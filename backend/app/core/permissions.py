from fastapi import Depends, HTTPException

from app.core.security import get_current_user
from app.models.profile import Profile, UserRole


def require_roles(*allowed_roles: UserRole):

    def role_checker(
        current_user: Profile = Depends(get_current_user)) -> Profile:

        if current_user.role not in allowed_roles:

            raise HTTPException(
                status_code=403,
                detail="Insufficient permissions"
            )

        return current_user

    return role_checker