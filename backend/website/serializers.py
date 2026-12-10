
from rest_framework import serializers

from .models import (
    Profil,
    Pengurus,
    Layanan,
    Berita,
    Agenda,
    Pesan,
    Tautan,
)


# 1. Serializer Profil
class ProfilSerializer(serializers.ModelSerializer):
    jenis_display = serializers.CharField(
        source="get_jenis_display",
        read_only=True,
    )

    class Meta:
        model = Profil
        fields = (
            "id",
            "nama",
            "nama_singkat",
            "jenis",
            "jenis_display",
            "organisasi_induk",
            "tagline",
            "tentang",
            "sejarah",
            "visi",
            "misi",
            "alamat",
            "telepon",
            "email",
            "jam_layanan",
            "gambar_hero",
            "statistik_1_label",
            "statistik_1_nilai",
            "statistik_2_label",
            "statistik_2_nilai",
            "statistik_3_label",
            "statistik_3_nilai",
        )


# 2. Serializer Pengurus
class PengurusSerializer(serializers.ModelSerializer):

    class Meta:
        model = Pengurus
        fields = (
            "id",
            "nama",
            "jabatan",
            "periode",
            "foto",
            "urutan",
        )


# 3. Serializer Layanan
class LayananSerializer(serializers.ModelSerializer):

    class Meta:
        model = Layanan
        fields = (
            "id",
            "nama",
            "slug",
            "ringkasan",
            "deskripsi",
            "gambar",
            "urutan",
        )

        read_only_fields = ("slug",)


# 4. Serializer Berita
class BeritaSerializer(serializers.ModelSerializer):
    status_display = serializers.CharField(
        source="get_status_display",
        read_only=True,
    )

    class Meta:
        model = Berita
        fields = (
            "id",
            "judul",
            "slug",
            "ringkasan",
            "isi",
            "gambar_sampul",
            "tanggal_terbit",
            "status",
            "status_display",
        )

        read_only_fields = ("slug",)

    def validate_judul(self, value):
        value = value.strip()

        if len(value) < 5:
            raise serializers.ValidationError(
                "Judul minimal 5 karakter."
            )

        return value

    def validate_isi(self, value):
        value = value.strip()

        if len(value) < 20:
            raise serializers.ValidationError(
                "Isi berita minimal 20 karakter."
            )

        return value

    def validate_gambar_sampul(self, value):
        if value and value.size > 5 * 1024 * 1024:
            raise serializers.ValidationError(
                "Ukuran gambar maksimal 5 MB."
            )

        return value


# 5. Serializer Agenda
class AgendaSerializer(serializers.ModelSerializer):

    class Meta:
        model = Agenda
        fields = (
            "id",
            "nama_kegiatan",
            "waktu_mulai",
            "tempat",
            "keterangan",
        )


# 6. Serializer Pengiriman Pesan Publik
class PesanSerializer(serializers.ModelSerializer):

    class Meta:
        model = Pesan
        fields = (
            "id",
            "nama",
            "email",
            "subjek",
            "pesan",
            "waktu_kirim",
        )

        read_only_fields = (
            "id",
            "waktu_kirim",
        )

    def validate_nama(self, value):
        value = value.strip()

        if len(value) < 3:
            raise serializers.ValidationError(
                "Nama minimal 3 karakter."
            )

        return value

    def validate_subjek(self, value):
        value = value.strip()

        if len(value) < 5:
            raise serializers.ValidationError(
                "Subjek minimal 5 karakter."
            )

        return value

    def validate_pesan(self, value):
        value = value.strip()

        if len(value) < 20:
            raise serializers.ValidationError(
                "Pesan minimal 20 karakter."
            )

        if len(value) > 2000:
            raise serializers.ValidationError(
                "Pesan maksimal 2000 karakter."
            )

        return value


# 7. Serializer Tautan
class TautanSerializer(serializers.ModelSerializer):

    class Meta:
        model = Tautan
        fields = (
            "id",
            "nama",
            "url",
            "urutan",
        )


# 8. Serializer Pesan Khusus Pengurus
class KelolaPesanSerializer(serializers.ModelSerializer):

    class Meta:
        model = Pesan
        fields = (
            "id",
            "nama",
            "email",
            "subjek",
            "pesan",
            "waktu_kirim",
            "sudah_dibaca",
        )

        read_only_fields = fields
