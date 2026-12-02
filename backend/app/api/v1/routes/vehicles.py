from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.permissions import require_roles

from app.models.profile import Profile, UserRole

from app.schemas.vehicle import (
    VehicleCreate,
    VehicleResponse
)

from app.services.vehicle_service import create_vehicle


router = APIRouter(
    prefix="/vehicles",
    tags=["Vehicles"]
)


@router.post(
    "",
    response_model=VehicleResponse,
    status_code=status.HTTP_201_CREATED
)
def register_vehicle(

    vehicle_data: VehicleCreate,

    db: Session = Depends(get_db),

    current_user: Profile = Depends(
        require_roles(UserRole.CUSTOMER)
    )

):

    return create_vehicle(
        db=db,
        vehicle_data=vehicle_data,
        owner_id=current_user.id
    )