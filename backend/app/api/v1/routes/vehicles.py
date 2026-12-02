from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.permissions import require_roles

from app.models.profile import Profile, UserRole
from uuid import UUID

from app.schemas.vehicle import (
    VehicleCreate,
    VehicleUpdate,
    VehicleResponse,
    VehicleListResponse
)

from app.services.vehicle_service import create_vehicle,get_vehicles,get_vehicle_by_id, update_vehicle,vehicle_update

from uuid import UUID
from fastapi import Query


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


@router.get(
    "",
    response_model=VehicleListResponse
)
def list_vehicles(

    page: int = Query(
        default=1,
        ge=1
    ),

    page_size: int = Query(
        default=10,
        ge=1,
        le=100
    ),

    search: str | None = Query(
        default=None,
        max_length=100
    ),

    db: Session = Depends(get_db),

    current_user: Profile = Depends(
        require_roles(UserRole.CUSTOMER)
    )

):

    return get_vehicles(

        db=db,

        owner_id=current_user.id,

        page=page,

        page_size=page_size,

        search=search

    )

@router.get(
    "/{vehicle_id}",
    response_model=VehicleResponse
)
def vehicle_details(

    vehicle_id: UUID,

    db: Session = Depends(get_db),

    current_user: Profile = Depends(
        require_roles(UserRole.CUSTOMER)
    )

):

    return get_vehicle_by_id(

        db=db,

        vehicle_id=vehicle_id,

        owner_id=current_user.id

    )

@router.patch(
    "/{vehicle_id}",
    response_model=VehicleResponse
)
def edit_vehicle(

    vehicle_id: UUID,

    vehicle_data: VehicleUpdate,

    db: Session = Depends(get_db),

    current_user: Profile = Depends(
        require_roles(UserRole.CUSTOMER)
    )

):

    return update_vehicle(

        db=db,

        vehicle_id=vehicle_id,

        owner_id=current_user.id,

        vehicle_data=vehicle_data

    )