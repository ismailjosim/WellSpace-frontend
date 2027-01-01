/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";

import jwt, { JwtPayload } from "jsonwebtoken";

export const verifyAccessToken = async (token: string) => {
  try {
    const secret = process.env.ACCESS_TOKEN_SECRET;
    if (!secret) {
      return {
        success: false,
        message: "Server authentication secret is not configured",
      };
    }

    const verifiedAccessToken = jwt.verify(token, secret) as JwtPayload;
    if (
      !verifiedAccessToken ||
      typeof verifiedAccessToken === "string" ||
      verifiedAccessToken.mfaRequired ||
      (verifiedAccessToken.tokenType &&
        verifiedAccessToken.tokenType !== "access")
    ) {
      return {
        success: false,
        message: "Invalid access token",
      };
    }

    return {
      success: true,
      message: "Token is valid",
      payload: verifiedAccessToken,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error?.message || "Invalid token",
    };
  }
};
