import { describe, it, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';
import { proxy } from '../src/proxy';
import { verifyAccessToken } from '../src/lib/JWTHandlers';
import { getRouteOwner } from '../src/lib/auth-utils';

const OLD_HARDCODED_FALLBACK =
  '7b9cdddfed5391cbc1d830621e7fda8be4bcee00b8264cee7203f940955544508e3a0c971d571f4acb3c81a277b496410d1b051e773dd796647658652edb65b9';

describe('Frontend proxy & JWT security (Fix #5 & #7)', () => {
  const originalSecret = process.env.ACCESS_TOKEN_SECRET;

  afterEach(() => {
    if (originalSecret === undefined) {
      delete process.env.ACCESS_TOKEN_SECRET;
    } else {
      process.env.ACCESS_TOKEN_SECRET = originalSecret;
    }
  });

  it('fails closed when ACCESS_TOKEN_SECRET is missing and never accepts hardcoded secret', async () => {
    delete process.env.ACCESS_TOKEN_SECRET;

    const forgedToken = jwt.sign(
      { userId: 'u-1', email: 'admin@test.local', role: 'ADMIN', tokenType: 'access' },
      OLD_HARDCODED_FALLBACK
    );

    const req = new NextRequest('http://localhost:3000/admin/dashboard', {
      headers: { cookie: `accessToken=${forgedToken}` },
    });

    const res = await proxy(req);
    assert.notEqual(res.status, 200, 'Must never allow access when ACCESS_TOKEN_SECRET is missing');
    assert.equal(res.status, 500, 'Missing ACCESS_TOKEN_SECRET must fail closed with 500');

    const verified = await verifyAccessToken(forgedToken);
    assert.equal(verified.success, false);
  });

  it('rejects mfaRequired or non-access tokens in proxy and verifyAccessToken', async () => {
    process.env.ACCESS_TOKEN_SECRET = 'frontend-test-secret-123456';

    const mfaLikeToken = jwt.sign(
      {
        userId: 'u-1',
        email: 'patient@test.local',
        role: 'PATIENT',
        mfaRequired: true,
        tokenType: 'mfa',
      },
      process.env.ACCESS_TOKEN_SECRET
    );

    const req = new NextRequest('http://localhost:3000/dashboard', {
      headers: { cookie: `accessToken=${mfaLikeToken}` },
    });

    const res = await proxy(req);
    assert.equal(res.status, 307);
    assert.ok(res.headers.get('location')?.includes('/login'));

    const verified = await verifyAccessToken(mfaLikeToken);
    assert.equal(verified.success, false);
  });

  it('protects /notifications and /consultation/room routes in auth-utils', () => {
    assert.equal(getRouteOwner('/notifications'), 'COMMON');
    assert.equal(getRouteOwner('/notifications/123'), 'COMMON');
    assert.equal(getRouteOwner('/consultation/room/appt-1'), 'COMMON');
  });
});
