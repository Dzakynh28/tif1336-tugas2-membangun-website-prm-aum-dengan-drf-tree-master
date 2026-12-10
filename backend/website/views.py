
from django.utils import timezone

from rest_framework import filters, mixins, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import ValidationError
from rest_framework.generics import get_object_or_404
from rest_framework.parsers import (
    JSONParser,
    MultiPartParser,
    FormParser,
)
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from drf_spectacular.utils import (
    extend_schema,
    OpenApiParameter,
)

from .models import (
    Profil,
    Pengurus,
    Layanan,
    Berita,
    Agenda,
    Pesan,
    Tautan,
)

from .serializers import (
    ProfilSerializer,
    PengurusSerializer,
    LayananSerializer,
    BeritaSerializer,
    AgendaSerializer,
    PesanSerializer,
    TautanSerializer,
    KelolaPesanSerializer,
)

from .permissions import IsStaffUser
from .pagination import BeritaPagination
from .throttles import PesanThrottle


# ==========================
# ENDPOINT PUBLIK
# ==========================


# 1. API Profil
class ProfilViewSet(viewsets.GenericViewSet):
    queryset = Profil.objects.all()
    serializer_class = ProfilSerializer
    permission_classes = [AllowAny]

    @extend_schema(responses=ProfilSerializer(many=False))
    def list(self, request):
        profil = get_object_or_404(
            self.get_queryset(),
            pk=1,
        )

        serializer = self.get_serializer(profil)

        return Response(serializer.data)


# 2. API Pengurus
class PengurusViewSet(
    mixins.ListModelMixin,
    viewsets.GenericViewSet,
):
    queryset = Pengurus.objects.all()
    serializer_class = PengurusSerializer
    permission_classes = [AllowAny]
    pagination_class = None


# 3. API Layanan
class LayananViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Layanan.objects.all()
    serializer_class = LayananSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"
    pagination_class = None


# 4. API Berita
class BeritaViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = BeritaSerializer
    permission_classes = [AllowAny]
    pagination_class = BeritaPagination

    lookup_field = "slug"

    filter_backends = [filters.SearchFilter]
    search_fields = ["judul", "isi"]

    def get_queryset(self):
        return Berita.objects.terbit()

    def filter_queryset(self, queryset):
        if self.action == "list":
            return super().filter_queryset(queryset)

        return queryset


# 5. API Agenda
class AgendaViewSet(
    mixins.ListModelMixin,
    viewsets.GenericViewSet,
):
    queryset = Agenda.objects.all()
    serializer_class = AgendaSerializer
    permission_classes = [AllowAny]
    pagination_class = None

    def get_queryset(self):
        queryset = super().get_queryset()
        waktu = self.request.query_params.get("waktu")
        sekarang = timezone.now()

        if waktu == "akan-datang":
            return queryset.filter(
                waktu_mulai__gte=sekarang
            ).order_by("waktu_mulai")

        if waktu == "selesai":
            return queryset.filter(
                waktu_mulai__lt=sekarang
            ).order_by("-waktu_mulai")

        if waktu not in (None, ""):
            raise ValidationError({
                "waktu": (
                    "Gunakan akan-datang atau selesai."
                )
            })

        return queryset.order_by("waktu_mulai")

    @extend_schema(
        parameters=[
            OpenApiParameter(
                name="waktu",
                type=str,
                enum=["akan-datang", "selesai"],
                description="Filter waktu kegiatan.",
            )
        ]
    )
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)


# 6. API Tautan
class TautanViewSet(
    mixins.ListModelMixin,
    viewsets.GenericViewSet,
):
    queryset = Tautan.objects.all()
    serializer_class = TautanSerializer
    permission_classes = [AllowAny]
    pagination_class = None


# 7. API Pengiriman Pesan
class PesanViewSet(
    mixins.CreateModelMixin,
    viewsets.GenericViewSet,
):
    queryset = Pesan.objects.all()
    serializer_class = PesanSerializer
    permission_classes = [AllowAny]
    throttle_classes = [PesanThrottle]


# ==========================
# ENDPOINT KHUSUS STAF
# ==========================


# 8. API Kelola Berita
class KelolaBeritaViewSet(viewsets.ModelViewSet):
    queryset = Berita.objects.all()
    serializer_class = BeritaSerializer
    permission_classes = [IsStaffUser]

    parser_classes = [
        JSONParser,
        MultiPartParser,
        FormParser,
    ]

    filter_backends = [filters.SearchFilter]
    search_fields = ["judul", "isi"]

    pagination_class = None


# 9. API Kelola Pesan
class KelolaPesanViewSet(
    viewsets.ReadOnlyModelViewSet
):
    queryset = Pesan.objects.all()
    serializer_class = KelolaPesanSerializer
    permission_classes = [IsStaffUser]
    pagination_class = None

    @extend_schema(
        request=None,
        responses=KelolaPesanSerializer,
    )
    @action(
        detail=True,
        methods=["patch"],
        url_path="baca",
    )
    def baca(self, request, pk=None):
        pesan = self.get_object()

        pesan.sudah_dibaca = True
        pesan.save(update_fields=["sudah_dibaca"])

        serializer = self.get_serializer(pesan)

        return Response(serializer.data)
