
from datetime import datetime, timedelta, timezone

from django.core.management.base import BaseCommand
from django.db import transaction
from django.utils.text import slugify

from website.models import (
    Profil,
    Pengurus,
    Layanan,
    Tautan,
    Berita,
    Agenda,
)


class Command(BaseCommand):
    help = "Mengisi data awal SMK Muhammadiyah Delanggu"

    @transaction.atomic
    def handle(self, *args, **options):

        wib = timezone(timedelta(hours=7))

        # ==========================
        # 1. PROFIL SEKOLAH
        # ==========================

        Profil.objects.update_or_create(
            pk=1,
            defaults={
                "nama": "SMK Muhammadiyah Delanggu",
                "nama_singkat": "SMK Muh Delanggu",
                "jenis": "pendidikan",
                "organisasi_induk": (
                    "Pimpinan Wilayah Muhammadiyah Jawa Tengah"
                ),
                "tagline": (
                    "Sekolah Menengah Kejuruan Muhammadiyah"
                ),
                "tentang": (
                    "SMK Muhammadiyah Delanggu merupakan "
                    "sekolah menengah kejuruan swasta di "
                    "Kecamatan Delanggu, Kabupaten Klaten, "
                    "Jawa Tengah. Sekolah ini memiliki "
                    "NPSN 20309693 dan akreditasi B."
                ),
                "sejarah": (
                    "SMK Muhammadiyah Delanggu merupakan "
                    "amal usaha Muhammadiyah di bidang "
                    "pendidikan kejuruan di Kabupaten Klaten. "
                    "Pada Februari 2025, sekolah memperingati "
                    "milad ke-32 melalui berbagai kegiatan "
                    "pendidikan, olahraga, dan kebudayaan."
                ),
                "alamat": (
                    "Karangmojo, Sabrang, Delanggu, "
                    "Klaten, Jawa Tengah 57471"
                ),
                "telepon": "0272552847",
                "email": "smkmuh_delanggu@yahoo.co.id",
                "statistik_1_label": "Peserta Didik",
                "statistik_1_nilai": "760",
                "statistik_2_label": "Guru",
                "statistik_2_nilai": "44",
                "statistik_3_label": "Program Keahlian",
                "statistik_3_nilai": "6",
            },
        )

        self.stdout.write(
            self.style.SUCCESS("Profil berhasil diisi.")
        )

        # ==========================
        # 2. PENGURUS
        # ==========================

        Pengurus.objects.update_or_create(
            nama="Rezky Atyka Wijaya",
            jabatan="Kepala Sekolah",
            defaults={
                "urutan": 1,
            },
        )

        self.stdout.write(
            self.style.SUCCESS("Pengurus berhasil diisi.")
        )

        # ==========================
        # 3. PROGRAM KEAHLIAN
        # ==========================

        daftar_layanan = [
            {
                "nama": "Teknik Otomotif",
                "ringkasan": (
                    "Pendidikan kejuruan bidang otomotif."
                ),
                "deskripsi": (
                    "Program keahlian yang mempelajari "
                    "dasar teknologi kendaraan, perawatan, "
                    "dan perbaikan kendaraan bermotor."
                ),
            },
            {
                "nama": "Layanan Kesehatan",
                "ringkasan": (
                    "Pendidikan kejuruan bidang kesehatan."
                ),
                "deskripsi": (
                    "Program keahlian yang mempelajari "
                    "dasar pelayanan kesehatan, perawatan, "
                    "dan pendampingan pasien."
                ),
            },
            {
                "nama": "Teknologi Farmasi",
                "ringkasan": (
                    "Pendidikan kejuruan bidang farmasi."
                ),
                "deskripsi": (
                    "Program keahlian yang mempelajari "
                    "dasar ilmu farmasi, sediaan obat, "
                    "dan pelayanan kefarmasian."
                ),
            },
            {
                "nama": "Akuntansi dan Keuangan Lembaga",
                "ringkasan": (
                    "Pendidikan bidang akuntansi dan keuangan."
                ),
                "deskripsi": (
                    "Program keahlian yang mempelajari "
                    "pencatatan transaksi, pembukuan, "
                    "dan penyusunan laporan keuangan."
                ),
            },
            {
                "nama": "Manajemen Perkantoran dan Layanan Bisnis",
                "ringkasan": (
                    "Pendidikan bidang administrasi perkantoran."
                ),
                "deskripsi": (
                    "Program keahlian yang mempelajari "
                    "administrasi, pengelolaan dokumen, "
                    "komunikasi, dan pelayanan bisnis."
                ),
            },
            {
                "nama": "Pemasaran",
                "ringkasan": (
                    "Pendidikan bidang pemasaran dan bisnis."
                ),
                "deskripsi": (
                    "Program keahlian yang mempelajari "
                    "dasar pemasaran, penjualan, promosi, "
                    "dan pelayanan pelanggan."
                ),
            },
        ]

        for urutan, layanan in enumerate(
            daftar_layanan, start=1
        ):
            Layanan.objects.update_or_create(
                slug=slugify(layanan["nama"]),
                defaults={
                    **layanan,
                    "urutan": urutan,
                },
            )

        self.stdout.write(
            self.style.SUCCESS(
                f"{len(daftar_layanan)} program keahlian berhasil diisi."
            )
        )

        # ==========================
        # 4. TAUTAN TERKAIT
        # ==========================

        daftar_tautan = [
            {
                "nama": "Website SMK Muhammadiyah Delanggu",
                "url": "http://www.smkmuhdelanggu.sch.id/",
            },
            {
                "nama": "Muhammadiyah",
                "url": "https://muhammadiyah.or.id/",
            },
            {
                "nama": "Kemendikdasmen",
                "url": "https://kemendikdasmen.go.id/",
            },
            {
                "nama": "Data Pokok Pendidikan",
                "url": "https://dapo.kemendikdasmen.go.id/",
            },
            {
                "nama": "Referensi Data Sekolah",
                "url": (
                    "https://referensi.data.kemendikdasmen.go.id/"
                    "tabs.php?npsn=20309693"
                ),
            },
        ]

        for urutan, tautan in enumerate(
            daftar_tautan, start=1
        ):
            Tautan.objects.update_or_create(
                nama=tautan["nama"],
                defaults={
                    "url": tautan["url"],
                    "urutan": urutan,
                },
            )

        self.stdout.write(
            self.style.SUCCESS(
                f"{len(daftar_tautan)} tautan berhasil diisi."
            )
        )

        # ==========================
        # 5. BERITA SEKOLAH
        # ==========================

        daftar_berita = [
            {
                "judul": (
                    "Semarak Milad SMK Muhammadiyah Delanggu ke-32"
                ),
                "ringkasan": (
                    "Peringatan milad ke-32 dimeriahkan "
                    "dengan berbagai kegiatan dan perlombaan."
                ),
                "isi": (
                    "SMK Muhammadiyah Delanggu mengadakan "
                    "resepsi milad ke-32 pada 8 Februari 2025. "
                    "Rangkaian perayaan meliputi kirab budaya, "
                    "turnamen futsal, dan kompetisi olahraga "
                    "elektronik. Kegiatan ini menjadi sarana "
                    "pengembangan potensi dan kreativitas "
                    "peserta didik.\n\n"
                    "Sumber: PCM Delanggu\n"
                    "https://www.pcmdelanggu.or.id/2025/02/09/"
                    "milad-smk-muhammadiyah-delanggu-ke-32-gelar-aneka-kegiatan/"
                ),
                "tanggal_terbit": datetime(
                    2025, 2, 9, tzinfo=wib
                ),
            },
            {
                "judul": (
                    "Serah Terima Jabatan Kepala Sekolah"
                ),
                "ringkasan": (
                    "Pergantian kepemimpinan SMK Muhammadiyah "
                    "Delanggu dilaksanakan pada Mei 2025."
                ),
                "isi": (
                    "Serah terima jabatan kepala sekolah "
                    "dilaksanakan pada 22 Mei 2025 di aula "
                    "SMK Muhammadiyah Delanggu. Kegiatan "
                    "tersebut dihadiri unsur pimpinan "
                    "Muhammadiyah dan tenaga pendidik. "
                    "Maman A Rahman menerima amanah sebagai "
                    "pelaksana tugas kepala sekolah.\n\n"
                    "Sumber: PCM Delanggu\n"
                    "https://www.pcmdelanggu.or.id/2025/05/22/"
                    "serah-terima-jabatan-kepala-sekolah-smk-"
                    "muhammadiyah-delanggu-dan-sma-"
                    "muhammadiyah-2-delanggu-berjalan-lancar/"
                ),
                "tanggal_terbit": datetime(
                    2025, 5, 22, tzinfo=wib
                ),
            },
            {
                "judul": (
                    "Penguatan Wawasan Kebangsaan "
                    "Bersama Forkopimda Klaten"
                ),
                "ringkasan": (
                    "Forkopimda Klaten memberikan edukasi "
                    "wawasan kebangsaan kepada pelajar."
                ),
                "isi": (
                    "Pada 16 Juni 2025, SMK Muhammadiyah "
                    "Delanggu menjadi lokasi pelaksanaan "
                    "program Forkopimda Goes to School. "
                    "Kegiatan ini memberikan pemahaman "
                    "mengenai Pancasila, persatuan bangsa, "
                    "dan pembentukan karakter generasi muda. "
                    "Program tersebut juga bertujuan "
                    "mencegah kenakalan remaja.\n\n"
                    "Sumber: PCM Delanggu\n"
                    "https://www.pcmdelanggu.or.id/2025/06/16/"
                    "forkopimda-klaten-goes-to-school-sosialisasi-"
                    "wawasan-kebangsaan-di-smk-muhammadiyah-delanggu/"
                ),
                "tanggal_terbit": datetime(
                    2025, 6, 16, tzinfo=wib
                ),
            },
        ]

        for berita in daftar_berita:
            Berita.objects.update_or_create(
                slug=slugify(berita["judul"]),
                defaults={
                    **berita,
                    "status": Berita.Status.TERBIT,
                },
            )

        self.stdout.write(
            self.style.SUCCESS(
                f"{len(daftar_berita)} berita berhasil diisi."
            )
        )

        # ==========================
        # 6. AGENDA SEKOLAH
        # ==========================

        daftar_agenda = [
            {
                "nama_kegiatan": (
                    "Resepsi Milad SMK Muhammadiyah Delanggu ke-32"
                ),
                "waktu_mulai": datetime(
                    2025, 2, 8, tzinfo=wib
                ),
                "tempat": "SMK Muhammadiyah Delanggu",
                "keterangan": (
                    "Peringatan milad sekolah ke-32. "
                    "Jam mulai belum terverifikasi."
                ),
            },
            {
                "nama_kegiatan": (
                    "Serah Terima Jabatan Kepala Sekolah"
                ),
                "waktu_mulai": datetime(
                    2025, 5, 22, tzinfo=wib
                ),
                "tempat": "Aula SMK Muhammadiyah Delanggu",
                "keterangan": (
                    "Kegiatan pergantian kepemimpinan "
                    "sekolah bersama unsur Muhammadiyah. "
                    "Jam mulai belum terverifikasi."
                ),
            },
            {
                "nama_kegiatan": "Forkopimda Goes to School",
                "waktu_mulai": datetime(
                    2025, 6, 16, tzinfo=wib
                ),
                "tempat": "SMK Muhammadiyah Delanggu",
                "keterangan": (
                    "Sosialisasi wawasan kebangsaan "
                    "dan penguatan karakter pelajar. "
                    "Jam mulai belum terverifikasi."
                ),
            },
        ]

        for agenda in daftar_agenda:
            Agenda.objects.update_or_create(
                nama_kegiatan=agenda["nama_kegiatan"],
                defaults={
                    "waktu_mulai": agenda["waktu_mulai"],
                    "tempat": agenda["tempat"],
                    "keterangan": agenda["keterangan"],
                },
            )

        self.stdout.write(
            self.style.SUCCESS(
                f"{len(daftar_agenda)} agenda berhasil diisi."
            )
        )

        # ==========================
        # 7. RINGKASAN DATABASE
        # ==========================

        self.stdout.write("\nRingkasan database:")
        self.stdout.write(
            f"Profil   : {Profil.objects.count()}"
        )
        self.stdout.write(
            f"Pengurus : {Pengurus.objects.count()}"
        )
        self.stdout.write(
            f"Layanan  : {Layanan.objects.count()}"
        )
        self.stdout.write(
            f"Berita   : {Berita.objects.count()}"
        )
        self.stdout.write(
            f"Agenda   : {Agenda.objects.count()}"
        )
        self.stdout.write(
            f"Tautan   : {Tautan.objects.count()}"
        )

        # ==========================
        # SELESAI
        # ==========================

        self.stdout.write(
            self.style.SUCCESS(
                "\nSeed data sekolah berhasil dijalankan!"
            )
        )
