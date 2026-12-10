from rest_framework.permissions import BasePermission


class IsStaffUser(BasePermission):
    message = "Akses ini hanya diperbolehkan untuk staf."

    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and request.user.is_staff
        )