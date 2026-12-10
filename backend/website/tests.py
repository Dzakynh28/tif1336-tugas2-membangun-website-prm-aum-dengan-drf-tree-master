
from datetime import timedelta

from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.utils import timezone

from rest_framework import status
from rest_framework.test import APITestCase

from .models import (
    Profil,
    Pengurus,
    Layanan,
    Berita,
    Agenda,
    Pesan,
    Tautan,
)


User = get_user_model()


class WebsiteAPITestCase(APITestCase):

    @classmethod
    def setUpTestData(cls):

        # ==========================
        # DATA PROFIL
        # ==========================

        cls.profil = Profil.objects.create(
            nama="Sekolah Pengujian",
            nama_singkat="SMK Test",
            jenis="pendidikan",
            tentang="Profil khusus pengujian API.",
        )

        # ==========================
        # DATA PENGURUS
        # ==========================

        Pengurus.objects.create(
            nama="Pengurus Test",
            jabatan="Kepala Sekolah",
            urutan=1,
        )

        # ==========================
        # DATA LAYANAN
        # ==========================

        cls.layanan = Layanan.objects.create(
            nama="Teknik Otomotif",
            ringkasan="Program keahlian otomotif.",
            deskripsi="Program pengujian layanan sekolah.",
        )

        # ==========================
        # DATA BERITA
        # ==========================

        cls.berita = Berita.objects.create(
            judul="Kegiatan Milad Sekolah",
            ringkasan="Berita kegiatan sekolah.",
            isi="Kegiatan milad sekolah berjalan dengan baik.",
            status="terbit",
            tanggal_terbit=timezone.now() - timedelta(days=1),
        )

        cls.berita_draf = Berita.objects.create(
            judul="Berita Draf",
            ringkasan="Berita belum diterbitkan.",
            isi="Berita ini masih dalam proses penyuntingan.",
            status="draf",
        )

        cls.berita_mendatang = Berita.objects.create(
            judul="Berita Masa Depan",
            ringkasan="Berita terjadwal.",
            isi="Berita ini akan diterbitkan pada masa depan.",
            status="terbit",
            tanggal_terbit=timezone.now() + timedelta(days=7),
        )

        # ==========================
        # DATA AGENDA
        # ==========================

        cls.agenda_mendatang = Agenda.objects.create(
            nama_kegiatan="Agenda Mendatang",
            waktu_mulai=timezone.now() + timedelta(days=7),
            tempat="Aula Sekolah",
        )

        cls.agenda_selesai = Agenda.objects.create(
            nama_kegiatan="Agenda Selesai",
            waktu_mulai=timezone.now() - timedelta(days=7),
            tempat="Aula Sekolah",
        )

        # ==========================
        # DATA TAUTAN
        # ==========================

        Tautan.objects.create(
            nama="Muhammadiyah",
            url="https://muhammadiyah.or.id/",
            urutan=1,
        )

        # ==========================
        # AKUN PENGUJIAN
        # ==========================

        cls.staff = User.objects.create_user(
            username="staff_test",
            password="TestPassword123!",
            is_staff=True,
        )

        cls.user_biasa = User.objects.create_user(
            username="user_test",
            password="TestPassword123!",
            is_staff=False,
        )

    def setUp(self):
        cache.clear()

    def tearDown(self):
        cache.clear()

    # ==========================
    # HELPER
    # ==========================

    def login_jwt(self, username):

        response = self.client.post(
            "/api/auth/token/",
            {
                "username": username,
                "password": "TestPassword123!",
            },
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        token = response.data["access"]

        self.client.credentials(
            HTTP_AUTHORIZATION=f"Bearer {token}"
        )

    def payload_pesan(self):
        return {
            "nama": "Pengunjung Test",
            "email": "pengunjung@example.com",
            "subjek": "Informasi Pendaftaran",
            "pesan": (
                "Saya ingin mengetahui informasi "
                "pendaftaran peserta didik baru."
            ),
        }

    def payload_berita(self):
        return {
            "judul": "Berita Baru Pengujian",
            "ringkasan": "Ringkasan berita pengujian.",
            "isi": (
                "Berita ini dibuat untuk menguji "
                "endpoint pengelolaan berita."
            ),
            "status": "draf",
        }

    # ==========================
    # TEST 1: ENDPOINT PUBLIK
    # ==========================

    def test_endpoint_publik(self):

        endpoints = [
            "/api/profil/",
            "/api/pengurus/",
            "/api/layanan/",
            "/api/berita/",
            "/api/agenda/",
            "/api/tautan/",
        ]

        for endpoint in endpoints:
            with self.subTest(endpoint=endpoint):

                response = self.client.get(endpoint)

                self.assertEqual(
                    response.status_code,
                    status.HTTP_200_OK,
                )

    # ==========================
    # TEST 2: PROFIL SINGLETON
    # ==========================

    def test_profil_single_object(self):

        response = self.client.get("/api/profil/")

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        self.assertIsInstance(response.data, dict)

        self.assertEqual(
            response.data["nama"],
            self.profil.nama,
        )

    # ==========================
    # TEST 3: DETAIL LAYANAN
    # ==========================

    def test_detail_layanan(self):

        response = self.client.get(
            f"/api/layanan/{self.layanan.slug}/"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        self.assertEqual(
            response.data["nama"],
            self.layanan.nama,
        )

    # ==========================
    # TEST 4: FILTER BERITA PUBLIK
    # ==========================

    def test_berita_draf_dan_mendatang_tidak_tampil(self):

        response = self.client.get("/api/berita/")

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        slugs = [
            item["slug"]
            for item in response.data["results"]
        ]

        self.assertIn(self.berita.slug, slugs)

        self.assertNotIn(
            self.berita_draf.slug,
            slugs,
        )

        self.assertNotIn(
            self.berita_mendatang.slug,
            slugs,
        )

    # ==========================
    # TEST 5: DETAIL BERITA DRAF
    # ==========================

    def test_detail_berita_draf_404(self):

        response = self.client.get(
            f"/api/berita/{self.berita_draf.slug}/"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_404_NOT_FOUND,
        )

    # ==========================
    # TEST 6: DETAIL BERITA MASA DEPAN
    # ==========================

    def test_detail_berita_mendatang_404(self):

        response = self.client.get(
            f"/api/berita/{self.berita_mendatang.slug}/"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_404_NOT_FOUND,
        )

    # ==========================
    # TEST 7: PAGINATION
    # ==========================

    def test_pagination_berita(self):

        for i in range(7):
            Berita.objects.create(
                judul=f"Berita Pagination {i}",
                ringkasan="Ringkasan berita.",
                isi="Isi berita untuk pengujian pagination.",
                status="terbit",
                tanggal_terbit=timezone.now(),
            )

        response = self.client.get("/api/berita/")

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        self.assertEqual(response.data["count"], 8)

        self.assertEqual(
            len(response.data["results"]),
            6,
        )

        self.assertIsNotNone(response.data["next"])

        response_page_2 = self.client.get(
            "/api/berita/?page=2"
        )

        self.assertEqual(
            response_page_2.status_code,
            status.HTTP_200_OK,
        )

        self.assertEqual(
            len(response_page_2.data["results"]),
            2,
        )

    # ==========================
    # TEST 8: PENCARIAN BERITA
    # ==========================

    def test_pencarian_berita(self):

        response = self.client.get(
            "/api/berita/?search=milad"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        self.assertEqual(response.data["count"], 1)

        self.assertEqual(
            response.data["results"][0]["slug"],
            self.berita.slug,
        )

    # ==========================
    # TEST 9: FILTER AGENDA
    # ==========================

    def test_filter_agenda(self):

        response = self.client.get(
            "/api/agenda/?waktu=akan-datang"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        ids = [item["id"] for item in response.data]

        self.assertIn(
            self.agenda_mendatang.id,
            ids,
        )

        self.assertNotIn(
            self.agenda_selesai.id,
            ids,
        )

        response = self.client.get(
            "/api/agenda/?waktu=selesai"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        ids = [item["id"] for item in response.data]

        self.assertIn(
            self.agenda_selesai.id,
            ids,
        )

        self.assertNotIn(
            self.agenda_mendatang.id,
            ids,
        )

    # ==========================
    # TEST 10: PESAN VALID
    # ==========================

    def test_kirim_pesan_valid(self):

        response = self.client.post(
            "/api/pesan/",
            self.payload_pesan(),
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED,
        )

        self.assertEqual(Pesan.objects.count(), 1)

        self.assertTrue(
            Pesan.objects.filter(
                email="pengunjung@example.com"
            ).exists()
        )

    # ==========================
    # TEST 11: PESAN TIDAK VALID
    # ==========================

    def test_kirim_pesan_tidak_valid(self):

        response = self.client.post(
            "/api/pesan/",
            {
                "nama": "A",
                "email": "email-salah",
                "subjek": "Tes",
                "pesan": "Halo",
            },
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST,
        )

        self.assertIn("email", response.data)
        self.assertIn("pesan", response.data)

        self.assertEqual(Pesan.objects.count(), 0)

    # ==========================
    # TEST 12: THROTTLING PESAN
    # ==========================

    def test_throttling_pesan(self):

        for i in range(5):

            response = self.client.post(
                "/api/pesan/",
                self.payload_pesan(),
                format="json",
            )

            self.assertEqual(
                response.status_code,
                status.HTTP_201_CREATED,
            )

        response = self.client.post(
            "/api/pesan/",
            self.payload_pesan(),
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_429_TOO_MANY_REQUESTS,
        )

        self.assertEqual(Pesan.objects.count(), 5)

    # ==========================
    # TEST 13: LOGIN JWT
    # ==========================

    def test_login_jwt(self):

        response = self.client.post(
            "/api/auth/token/",
            {
                "username": "staff_test",
                "password": "TestPassword123!",
            },
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        self.assertIn("access", response.data)
        self.assertIn("refresh", response.data)

    # ==========================
    # TEST 14: TANPA TOKEN
    # ==========================

    def test_kelola_tanpa_token(self):

        response = self.client.get(
            "/api/kelola/berita/"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED,
        )

    # ==========================
    # TEST 15: PENGGUNA NON-STAF
    # ==========================

    def test_non_staff_ditolak(self):

        self.login_jwt("user_test")

        response = self.client.post(
            "/api/kelola/berita/",
            self.payload_berita(),
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN,
        )

    # ==========================
    # TEST 16: CRUD BERITA STAF
    # ==========================

    def test_staff_crud_berita(self):

        self.login_jwt("staff_test")

        # CREATE
        response = self.client.post(
            "/api/kelola/berita/",
            self.payload_berita(),
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED,
        )

        berita_id = response.data["id"]

        endpoint = (
            f"/api/kelola/berita/{berita_id}/"
        )

        # READ
        response = self.client.get(endpoint)

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        # UPDATE
        response = self.client.patch(
            endpoint,
            {
                "judul": "Berita Berhasil Diperbarui",
                "status": "terbit",
            },
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        self.assertEqual(
            response.data["judul"],
            "Berita Berhasil Diperbarui",
        )

        # DELETE
        response = self.client.delete(endpoint)

        self.assertEqual(
            response.status_code,
            status.HTTP_204_NO_CONTENT,
        )

        self.assertFalse(
            Berita.objects.filter(pk=berita_id).exists()
        )

    # ==========================
    # TEST 17: KELOLA PESAN
    # ==========================

    def test_staff_menandai_pesan_dibaca(self):

        pesan = Pesan.objects.create(
            **self.payload_pesan()
        )

        self.login_jwt("staff_test")

        response = self.client.get(
            "/api/kelola/pesan/"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        response = self.client.patch(
            f"/api/kelola/pesan/{pesan.id}/baca/",
            {},
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        pesan.refresh_from_db()

        self.assertTrue(pesan.sudah_dibaca)

        # Isi pesan tidak boleh diubah
        response = self.client.patch(
            f"/api/kelola/pesan/{pesan.id}/",
            {"pesan": "Isi pesan diubah"},
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_405_METHOD_NOT_ALLOWED,
        )
