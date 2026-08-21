from pathlib import Path

import arabic_reshaper
from bidi.algorithm import get_display
from fpdf import FPDF

FONT = "/Users/ahmed/Library/Fonts/IBMPlexSansArabic-Medium.ttf"
OUT = Path("/Users/ahmed/Desktop/oman/public/invoices")
OUT.mkdir(parents=True, exist_ok=True)


def ar(text: str) -> str:
    return get_display(arabic_reshaper.reshape(text))


class InvoicePdf(FPDF):
    def header(self) -> None:
        self.set_font("Plex", size=11)
        self.set_text_color(15, 92, 61)
        self.cell(0, 8, ar("Skills للمقاولات — فاتورة مواد بناء (نموذج تجريبي)"), align="C", new_x="LMARGIN", new_y="NEXT")
        self.set_draw_color(200, 16, 46)
        self.set_line_width(0.6)
        self.line(10, 18, 200, 18)
        self.ln(6)


def draw_invoice(path: Path, rows: list[tuple[str, str]], banner: str, banner_rgb: tuple[int, int, int]) -> None:
    pdf = InvoicePdf(orientation="P", unit="mm", format="A4")
    pdf.add_font("Plex", fname=FONT)
    pdf.set_auto_page_break(auto=True, margin=18)
    pdf.add_page()
    pdf.set_font("Plex", size=16)
    pdf.set_text_color(*banner_rgb)
    pdf.cell(0, 10, ar(banner), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.ln(4)
    pdf.set_text_color(18, 38, 28)
    pdf.set_font("Plex", size=12)
    for label, value in rows:
        pdf.set_fill_color(243, 239, 230)
        pdf.cell(70, 9, ar(label), border=1, fill=True, align="R")
        pdf.cell(120, 9, ar(value), border=1, align="R", new_x="LMARGIN", new_y="NEXT")
    pdf.ln(8)
    pdf.set_font("Plex", size=10)
    pdf.set_text_color(93, 107, 99)
    pdf.multi_cell(0, 6, ar("هذه فاتورة وهمية لأغراض تجربة نظام مجـان AI في الاجتماع. ليست مستنداً مالياً حقيقياً."))
    pdf.output(path)


draw_invoice(
    OUT / "INV-SEED-01-cement-ok.pdf",
    [
        ("رقم الفاتورة", "INV-SEED-01"),
        ("المورد", "إسمنت عُمان — الرسيل"),
        ("شهادة ICV", "ICV-OM-2281 (سارية)"),
        ("الصنف", "إسمنت بورتلاند — طن"),
        ("الكمية", "80 طن"),
        ("سعر الوحدة", "36.500 ر.ع"),
        ("الإجمالي", "2,920.000 ر.ع"),
        ("أمر الشراء", "PO-2026-201 — 80 طن × 36.500 ر.ع"),
        ("إيصال المستودع", "GRN-8901 — 80 طن مستلمة"),
        ("نتيجة المطابقة", "مطابقة تامة — اعتماد الصرف"),
    ],
    "فاتورة 1: مطابقة تماماً لأمر الشراء",
    (15, 122, 69),
)

draw_invoice(
    OUT / "INV-SEED-02-steel-plus5.pdf",
    [
        ("رقم الفاتورة", "INV-SEED-02"),
        ("المورد", "الخليج للاستيراد المعدني — مسقط"),
        ("الصنف", "حديد تسليح 16 مم — طن"),
        ("الكمية", "40 طن"),
        ("سعر أمر الشراء", "248.000 ر.ع / طن"),
        ("سعر الفاتورة", "253.000 ر.ع / طن"),
        ("الزيادة", "+ 5.000 ر.ع لكل طن"),
        ("الإجمالي الإضافي", "200.000 ر.ع"),
        ("أمر الشراء", "PO-2026-202 — 40 طن × 248.000 ر.ع"),
        ("إيصال المستودع", "GRN-8902 — 40 طن مستلمة"),
        ("نتيجة المطابقة", "تحذير أحمر — أوقف الصرف"),
    ],
    "فاتورة 2: زيادة 5 ريالات على طن الحديد",
    (200, 16, 46),
)

draw_invoice(
    OUT / "INV-SEED-03-icv-expired.pdf",
    [
        ("رقم الفاتورة", "INV-SEED-03"),
        ("المورد", "مسقط ستيل للتجارة"),
        ("شهادة ICV", "ICV-OM-1188"),
        ("انتهاء الشهادة", "31 ديسمبر 2025 — منتهية"),
        ("الصنف", "حديد تسليح 12 مم — طن"),
        ("الكمية", "25 طن"),
        ("سعر الوحدة", "241.000 ر.ع"),
        ("أمر الشراء", "PO-2026-203 — 25 طن × 241.000 ر.ع"),
        ("إيصال المستودع", "GRN-8903 — 25 طن مستلمة"),
        ("مطابقة السعر/الكمية", "مطابقة"),
        ("تنبيه المدير", "شهادة ICV منتهية — لا تُحتسب في نسبة الشركة"),
    ],
    "فاتورة 3: مورد شهادته ICV منتهية",
    (154, 107, 18),
)

print("wrote", list(OUT.iterdir()))
