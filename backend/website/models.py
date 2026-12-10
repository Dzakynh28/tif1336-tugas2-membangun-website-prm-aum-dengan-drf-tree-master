
from django.db import models
from django.utils import timezone
from django.utils.text import slugify


# Fungsi untuk membuat slug otomatis dan unik
def generate_unique_slug(instance, value):
    model = instance.__class__
    max_length = instance._meta.get_field("slug").max_length
    base_slug = slugify(value) or "item"
    base_slug = base_slug[:max_length]
    slug = base_slug
    counter = 2

    queryset = model.objects.exclude(pk=instance.pk)

    while queryset.filter(slug=slug).exists():
        suffix = f"-{counter}"
        slug = f"{base_slug[:max_length - len(suffix)]}{suffix}"
        counter += 1

    return slug


# 1. Model Profil
class Profil(models.Model):

    class Jenis(models.TextChoices):
        PRM = "prm", "PRM"
        PENDIDIKAN = "pendidikan", "AUM Pendidikan"
        KESEHATAN = "kesehatan", "AUM Kesehatan"
        SOSIAL = "sosial", "AUM Sosial"
        EKONOMI = "ekonomi", "AUM Ekonomi"
        LAINNYA = "lainnya", "AUM Lainnya"

    nama = models.CharField(max_length=200)
    nama_singkat = models.CharField(max_length=100)

    jenis = models.CharField(
        max_length=20,
        choices=Jenis.choices,
        default=Jenis.PENDIDIKAN,
    )

    organisasi_induk = models.CharField(
        max_length=200,
        blank=True,
    )

    tagline = models.CharField(max_length=255, blank=True)
    tentang = models.TextField(blank=True)
    sejarah = models.TextField(blank=True)
    visi = models.TextField(blank=True)

    misi = models.TextField(
        blank=True,
        help_text="Tuliskan satu misi per baris.",
    )

    alamat = models.TextField(blank=True)
    telepon = models.CharField(max_length=30, blank=True)
    email = models.EmailField(blank=True)
    jam_layanan = models.CharField(max_length=200, blank=True)

    gambar_hero = models.ImageField(
        upload_to="profil/",
        blank=True,
    )

    statistik_1_label = models.CharField(
        max_length=100,
        blank=True,
    )
    statistik_1_nilai = models.CharField(
        max_length=50,
        blank=True,
    )

    statistik_2_label = models.CharField(
        max_length=100,
        blank=True,
    )
    statistik_2_nilai = models.CharField(
        max_length=50,
        blank=True,
    )

    statistik_3_label = models.CharField(
        max_length=100,
        blank=True,
    )
    statistik_3_nilai = models.CharField(
        max_length=50,
        blank=True,
    )

    class Meta:
        verbose_name = "Profil"
        verbose_name_plural = "Profil"

        constraints = [
            models.CheckConstraint(
                condition=models.Q(id=1),
                name="profil_singleton_id",
            )
        ]

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nama


# 2. Model Pengurus
class Pengurus(models.Model):
    nama = models.CharField(max_length=150)
    jabatan = models.CharField(max_length=150)
    periode = models.CharField(max_length=50, blank=True)

    foto = models.ImageField(
        upload_to="pengurus/",
        blank=True,
    )

    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        verbose_name = "Pengurus"
        verbose_name_plural = "Pengurus"
        ordering = ["urutan", "nama"]

    def __str__(self):
        return f"{self.nama} - {self.jabatan}"


# 3. Model Layanan
class Layanan(models.Model):
    nama = models.CharField(max_length=200)

    slug = models.SlugField(
        max_length=220,
        unique=True,
        blank=True,
    )

    ringkasan = models.CharField(max_length=300)
    deskripsi = models.TextField()

    gambar = models.ImageField(
        upload_to="layanan/",
        blank=True,
    )

    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        verbose_name = "Layanan"
        verbose_name_plural = "Layanan"
        ordering = ["urutan", "nama"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(self, self.nama)

        super().save(*args, **kwargs)

    def __str__(self):
        return self.nama


# Custom QuerySet untuk berita publik
class BeritaQuerySet(models.QuerySet):

    def terbit(self):
        return self.filter(
            status="terbit",
            tanggal_terbit__lte=timezone.now(),
        )


# 4. Model Berita
class Berita(models.Model):

    class Status(models.TextChoices):
        DRAF = "draf", "Draf"
        TERBIT = "terbit", "Terbit"

    judul = models.CharField(max_length=250)

    slug = models.SlugField(
        max_length=270,
        unique=True,
        blank=True,
    )

    ringkasan = models.CharField(max_length=300)
    isi = models.TextField()

    gambar_sampul = models.ImageField(
        upload_to="berita/",
        blank=True,
    )

    tanggal_terbit = models.DateTimeField(
        default=timezone.now,
    )

    status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.DRAF,
    )

    objects = BeritaQuerySet.as_manager()

    class Meta:
        verbose_name = "Berita"
        verbose_name_plural = "Berita"
        ordering = ["-tanggal_terbit", "-id"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(self, self.judul)

        super().save(*args, **kwargs)

    def __str__(self):
        return self.judul


# 5. Model Agenda
class Agenda(models.Model):
    nama_kegiatan = models.CharField(max_length=200)
    waktu_mulai = models.DateTimeField()
    tempat = models.CharField(max_length=255)
    keterangan = models.TextField(blank=True)

    class Meta:
        verbose_name = "Agenda"
        verbose_name_plural = "Agenda"
        ordering = ["waktu_mulai"]

    def __str__(self):
        return self.nama_kegiatan


# 6. Model Pesan
class Pesan(models.Model):
    nama = models.CharField(max_length=150)
    email = models.EmailField()
    subjek = models.CharField(max_length=200)
    pesan = models.TextField()
    waktu_kirim = models.DateTimeField(auto_now_add=True)
    sudah_dibaca = models.BooleanField(default=False)

    class Meta:
        verbose_name = "Pesan Masuk"
        verbose_name_plural = "Pesan Masuk"
        ordering = ["-waktu_kirim"]

    def __str__(self):
        return f"{self.nama} - {self.subjek}"


# 7. Model Tautan
class Tautan(models.Model):
    nama = models.CharField(max_length=150)
    url = models.URLField(max_length=500)
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        verbose_name = "Tautan Terkait"
        verbose_name_plural = "Tautan Terkait"
        ordering = ["urutan", "nama"]

    def __str__(self):
        return self.nama
