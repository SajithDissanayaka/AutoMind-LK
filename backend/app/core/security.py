from uuid import UUID

import httpx

from fastapi import Depends, HTTPException
from fastapi.security import (HTTPBearer,HTTPAuthorizationCredentials)

from sqlalchemy.orm import Session

from app.core.config import (SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)

from app.core.database import get_db
from app.models.profile import Profile


bearer_scheme = HTTPBearer(auto_error=False)


def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(
        bearer_scheme
    ),
    db: Session = Depends(get_db)
) -> Profile:

    if credentials is None:

        raise HTTPException(
            status_code=401,
            detail="Authentication required",
            headers={"WWW-Authenticate": "Bearer"}
        )

    token = credentials.credentials

    try:

        response = httpx.get(
            f"{SUPABASE_URL.rstrip('/')}/auth/v1/user",
            headers={
                "apikey": SUPABASE_PUBLISHABLE_KEY,
                "Authorization": f"Bearer {token}"
            },
            timeout=10.0
        )

    except httpx.RequestError:

        raise HTTPException(
            status_code=503,
            detail="Authentication service unavailable"
        )

    if response.status_code in (401, 403):

        raise HTTPException(
            status_code=401,
            detail="Invalid or expired access token",
            headers={"WWW-Authenticate": "Bearer"}
        )

    if response.status_code != 200:

        raise HTTPException(
            status_code=503,
            detail="Authentication service unavailable"
        )

    try:

        auth_user = response.json()

        user_id = UUID(auth_user["id"])

    except (ValueError, KeyError, TypeError):

        raise HTTPException(
            status_code=502,
            detail="Invalid authentication response"
        )

    profile = db.get(Profile, user_id)

    if profile is None:

        raise HTTPException(
            status_code=403,
            detail="User profile not found"
        )

    if not profile.is_active:

        raise HTTPException(
            status_code=403,
            detail="Account is inactive"
        )

    return profile