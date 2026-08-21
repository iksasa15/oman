from pathlib import Path

import arabic_reshaper
from bidi.algorithm import get_display
from fpdf import FPDF

FONT = "/Users/ahmed/Library/Fonts/IBMPlexSansArabic-Medium.ttf"
OUT = Path("/Users/ahmed/Desktop/oman/docs/nda-marketing.pdf")


def ar(text: str) -> str:
    return get_display(arabic_reshaper.reshape(text))


class NdaPdf(FPDF):
    def header(self) -> None:
        self.set_font("Plex", size=10)
        self.set_text_color(154, 107, 18)
        self.cell(0, 8, ar("Skills للمقاولات — مجـان AI — اتفاقية سرية"), align="C", new_x="LMARGIN", new_y="NEXT")
        self.set_draw_color(15, 92, 61)
        self.set_line_width(0.5)
        self.line(12, 16, 198, 16)
        self.ln(4)


pdf = NDA = NdaPdf(orientation="P", unit="mm", format="A4")
pdf.add_font("Plex", fname=FONT)
pdf.set_auto_page_break(auto=True, margin=18)
pdf.add_page()
pdf.set_font("Plex", size=16)
pdf.set_text_color(18, 38, 28)
pdf.cell(0, 10, ar("اتفاقية عدم إفشاء معلومات (NDA)"), align="C", new_x="LMARGIN", new_y="NEXT")
pdf.set_font("Plex", size=11)
pdf.cell(0, 8, ar("التاريخ: 16 أغسطس 2026 — مسقط، سلطنة عُمان"), align="C", new_x="LMARGIN", new_y="NEXT")
pdf.ln(4)
pdf.set_font("Plex", size=12)
body = [
    "أُبرمت هذه الاتفاقية بين شركة Skills للمقاولات (الطرف المفصح) وموظفة التسويق الموقّعة أدناه (الطرف المتلقي)، بخصوص نظام مجـان AI واجتماع العرض.",
    "1. المعلومات السرية تشمل: شاشات النظام، ملخصات المناقصات، تنبيهات واتساب، الفواتير، أوامر الشراء، نسب ICV، أرقام الهواتف، ومفاتيح الإرسال.",
    "2. يلتزم الطرف المتلقي بعدم مشاركة المعلومات أو تصوير الشاشات التي تظهر أرقاماً أو شهادات، واستخدامها فقط للتحضير النفسي والتسويقي للاجتماع.",
    "3. تسري السرية من تاريخ التوقيع ولمدة سنتين.",
    "4. عند انتهاء المهمة تُحذف النسخ المحلية ما لم يُطلب إبقاؤها داخل الشركة.",
    "5. القانون الواجب التطبيق: قوانين سلطنة عُمان، والاختصاص لمحاكم مسقط.",
]
for paragraph in body:
    pdf.multi_cell(0, 8, ar(paragraph))
    pdf.ln(2)
pdf.ln(8)
pdf.cell(95, 8, ar("الطرف المفصح — Skills للمقاولات"), new_x="RIGHT")
pdf.cell(95, 8, ar("الطرف المتلقي — موظفة التسويق"), new_x="LMARGIN", new_y="NEXT")
pdf.ln(4)
for _ in range(4):
    pdf.cell(95, 8, ar("____________________"), new_x="RIGHT")
    pdf.cell(95, 8, ar("____________________"), new_x="LMARGIN", new_y="NEXT")
pdf.output(OUT)
print("wrote", OUT)
