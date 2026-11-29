from fastapi import APIRouter, Depends

from app.core.security import get_current_user
from app.models.profile import Profile
from app.schemas.profile import ProfileResponse
from app.core.permissions import require_roles
from app.models.profile import UserRole


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.get(
    "/me",
    response_model=ProfileResponse
)
def get_me(
    current_user: Profile = Depends(get_current_user)
):
    
    return current_user

@router.get("/customer-access")
def customer_access(
    current_user: Profile = Depends(
        require_roles(UserRole.CUSTOMER)
    )
):
    return {
        "message": "Customer access granted",
        "role": current_user.role.value
    }


@router.get("/mechanic-access")
def mechanic_access(
    current_user: Profile = Depends(
        require_roles(UserRole.MECHANIC)
    )
):
    return {
        "message": "Mechanic access granted",
        "role": current_user.role.value
    }


@router.get("/admin-access")
def admin_access(
    current_user: Profile = Depends(
        require_roles(UserRole.ADMIN)
    )
):
    return {
        "message": "Admin access granted",
        "role": current_user.role.value
    }