from rest_framework.routers import DefaultRouter

from .views import (
    ProfilViewSet,
    PengurusViewSet,
    LayananViewSet,
    BeritaViewSet,
    AgendaViewSet,
    TautanViewSet,
    PesanViewSet,
    KelolaBeritaViewSet,
    KelolaPesanViewSet,
)

router = DefaultRouter()

router.register("profil", ProfilViewSet, basename="profil")
router.register("pengurus", PengurusViewSet, basename="pengurus")
router.register("layanan", LayananViewSet, basename="layanan")
router.register("berita", BeritaViewSet, basename="berita")
router.register("agenda", AgendaViewSet, basename="agenda")
router.register("tautan", TautanViewSet, basename="tautan")
router.register("pesan", PesanViewSet, basename="pesan")

router.register(
    "kelola/berita",
    KelolaBeritaViewSet,
    basename="kelola-berita",
)

router.register(
    "kelola/pesan",
    KelolaPesanViewSet,
    basename="kelola-pesan",
)

urlpatterns = router.urls