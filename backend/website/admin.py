
from django.contrib import admin

from .models import (
    Profil,
    Pengurus,
    Layanan,
    Berita,
    Agenda,
    Pesan,
    Tautan,
)


# Identitas Django Admin
admin.site.site_header = "Admin SMK Muhammadiyah Delanggu"
admin.site.site_title = "Admin SMK Muhammadiyah Delanggu"
admin.site.index_title = "Dashboard Pengelolaan Website"


# 1. Admin Profil
@admin.register(Profil)
class ProfilAdmin(admin.ModelAdmin):
    list_display = (
        "nama",
        "nama_singkat",
        "jenis",
        "organisasi_induk",
    )

    search_fields = (
        "nama",
        "nama_singkat",
        "organisasi_induk",
    )

    fieldsets = (
        (
            "Identitas Sekolah",
            {
                "fields": (
                    "nama",
                    "nama_singkat",
                    "jenis",
                    "organisasi_induk",
                    "tagline",
                    "gambar_hero",
                )
            },
        ),
        (
            "Profil Sekolah",
            {
                "fields": (
                    "tentang",
                    "sejarah",
                    "visi",
                    "misi",
                )
            },
        ),
        (
            "Kontak dan Alamat",
            {
                "fields": (
                    "alamat",
                    "telepon",
                    "email",
                    "jam_layanan",
                )
            },
        ),
        (
            "Statistik Sekolah",
            {
                "fields": (
                    ("statistik_1_label", "statistik_1_nilai"),
                    ("statistik_2_label", "statistik_2_nilai"),
                    ("statistik_3_label", "statistik_3_nilai"),
                )
            },
        ),
    )

    def has_add_permission(self, request):
        return (
            super().has_add_permission(request)
            and not Profil.objects.exists()
        )

    def has_delete_permission(self, request, obj=None):
        return False


# 2. Admin Pengurus
@admin.register(Pengurus)
class PengurusAdmin(admin.ModelAdmin):
    list_display = (
        "nama",
        "jabatan",
        "periode",
        "urutan",
    )

    search_fields = ("nama", "jabatan")
    list_filter = ("periode",)
    list_editable = ("urutan",)
    ordering = ("urutan", "nama")


# 3. Admin Layanan
@admin.register(Layanan)
class LayananAdmin(admin.ModelAdmin):
    list_display = (
        "nama",
        "slug",
        "urutan",
    )

    search_fields = (
        "nama",
        "ringkasan",
        "deskripsi",
    )

    prepopulated_fields = {
        "slug": ("nama",),
    }

    list_editable = ("urutan",)
    ordering = ("urutan", "nama")


# 4. Admin Berita
@admin.register(Berita)
class BeritaAdmin(admin.ModelAdmin):
    list_display = (
        "judul",
        "status",
        "tanggal_terbit",
    )

    search_fields = (
        "judul",
        "ringkasan",
        "isi",
    )

    list_filter = (
        "status",
        "tanggal_terbit",
    )

    prepopulated_fields = {
        "slug": ("judul",),
    }

    date_hierarchy = "tanggal_terbit"

    ordering = ("-tanggal_terbit", "-id")

    list_per_page = 20


# 5. Admin Agenda
@admin.register(Agenda)
class AgendaAdmin(admin.ModelAdmin):
    list_display = (
        "nama_kegiatan",
        "waktu_mulai",
        "tempat",
    )

    search_fields = (
        "nama_kegiatan",
        "tempat",
        "keterangan",
    )

    list_filter = ("waktu_mulai",)

    date_hierarchy = "waktu_mulai"

    ordering = ("waktu_mulai",)


# 6. Admin Pesan Masuk
@admin.register(Pesan)
class PesanAdmin(admin.ModelAdmin):
    list_display = (
        "nama",
        "email",
        "subjek",
        "waktu_kirim",
        "sudah_dibaca",
    )

    search_fields = (
        "nama",
        "email",
        "subjek",
        "pesan",
    )

    list_filter = (
        "sudah_dibaca",
        "waktu_kirim",
    )

    readonly_fields = (
        "nama",
        "email",
        "subjek",
        "pesan",
        "waktu_kirim",
        "sudah_dibaca",
    )

    ordering = ("-waktu_kirim",)

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False


# 7. Admin Tautan
@admin.register(Tautan)
class TautanAdmin(admin.ModelAdmin):
    list_display = (
        "nama",
        "url",
        "urutan",
    )

    search_fields = ("nama", "url")

    list_editable = ("urutan",)

    ordering = ("urutan", "nama")
