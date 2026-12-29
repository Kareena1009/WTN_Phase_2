package com.eventflow.services.ticket;

import com.lowagie.text.*;
import com.lowagie.text.Font;
import com.lowagie.text.Image;
import com.lowagie.text.Rectangle;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.stereotype.Component;

import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;

@Component
public class PdfTicketGenerator {

    private final QrCodeUtil qrCodeUtil;

    public PdfTicketGenerator(QrCodeUtil qrCodeUtil) {
        this.qrCodeUtil = qrCodeUtil;
    }

    public byte[] generatePdf(Ticket ticket) {
        try {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            Document doc = new Document(PageSize.A5.rotate(), 28, 28, 24, 24);
            PdfWriter.getInstance(doc, out);
            doc.open();

            Color navy = new Color(11, 18, 32);
            Color indigo = new Color(79, 70, 229);
            Color slate = new Color(100, 116, 139);
            Color lightBg = new Color(248, 250, 252);
            Color emerald = new Color(5, 150, 105);

            // Header bar
            PdfPTable header = new PdfPTable(2);
            header.setWidthPercentage(100);
            header.setWidths(new float[]{3f, 1.2f});

            PdfPCell brandCell = new PdfPCell();
            brandCell.setBackgroundColor(navy);
            brandCell.setBorder(Rectangle.NO_BORDER);
            brandCell.setPadding(16);
            Font brandFont = new Font(Font.HELVETICA, 14, Font.BOLD, Color.WHITE);
            Font subBrand = new Font(Font.HELVETICA, 9, Font.NORMAL, new Color(148, 163, 184));
            brandCell.addElement(new Paragraph("EVENTFLOW  •  OFFICIAL ENTRY PASS", brandFont));
            brandCell.addElement(new Paragraph(ticket.getEvent().getCategory().getName().toUpperCase(), subBrand));
            header.addCell(brandCell);

            PdfPCell badgeCell = new PdfPCell();
            badgeCell.setBackgroundColor(ticket.getStatus() == Ticket.Status.CHECKED_IN ? emerald : indigo);
            badgeCell.setBorder(Rectangle.NO_BORDER);
            badgeCell.setPadding(16);
            badgeCell.setHorizontalAlignment(Element.ALIGN_CENTER);
            badgeCell.setVerticalAlignment(Element.ALIGN_MIDDLE);
            Font statusFont = new Font(Font.HELVETICA, 11, Font.BOLD, Color.WHITE);
            Paragraph statusP = new Paragraph(ticket.getStatus().name(), statusFont);
            statusP.setAlignment(Element.ALIGN_CENTER);
            badgeCell.addElement(statusP);
            header.addCell(badgeCell);

            doc.add(header);

            // Body: Details + QR
            PdfPTable body = new PdfPTable(2);
            body.setWidthPercentage(100);
            body.setWidths(new float[]{2.5f, 1.4f});

            PdfPCell info = new PdfPCell();
            info.setBackgroundColor(lightBg);
            info.setBorder(Rectangle.BOX);
            info.setBorderColor(new Color(226, 232, 240));
            info.setPadding(16);

            Font titleFont = new Font(Font.HELVETICA, 18, Font.BOLD, navy);
            Font labelFont = new Font(Font.HELVETICA, 8, Font.BOLD, slate);
            Font valueFont = new Font(Font.HELVETICA, 11, Font.BOLD, navy);
            Font monoFont = new Font(Font.COURIER, 10, Font.BOLD, indigo);

            info.addElement(new Paragraph(ticket.getEvent().getTitle(), titleFont));
            info.addElement(new Paragraph(" "));

            addField(info, "ATTENDEE", ticket.getUser().getFullName() + "  (" + ticket.getUser().getEmail() + ")", labelFont, valueFont);
            addField(info, "DATE & TIME",
                    ticket.getEvent().getEventDate().format(DateTimeFormatter.ofPattern("dd MMM yyyy"))
                            + "  •  " + ticket.getEvent().getEventTime().format(DateTimeFormatter.ofPattern("hh:mm a")),
                    labelFont, valueFont);
            addField(info, "VENUE", ticket.getEvent().getVenue() + ", " + ticket.getEvent().getCity(), labelFont, valueFont);
            addField(info, "BOOKING ID  /  TICKET CODE",
                    ticket.getBooking().getBookingCode() + "   |   " + ticket.getTicketCode(), labelFont, monoFont);
            addField(info, "VERIFICATION TOKEN", ticket.getVerificationToken(), labelFont, monoFont);

            body.addCell(info);

            PdfPCell qrCell = new PdfPCell();
            qrCell.setBackgroundColor(Color.WHITE);
            qrCell.setBorder(Rectangle.BOX);
            qrCell.setBorderColor(new Color(226, 232, 240));
            qrCell.setPadding(14);
            qrCell.setHorizontalAlignment(Element.ALIGN_CENTER);
            qrCell.setVerticalAlignment(Element.ALIGN_MIDDLE);

            byte[] qrBytes = qrCodeUtil.generateQrPngBytes(ticket.getQrPayload(), 260);
            Image qrImg = Image.getInstance(qrBytes);
            qrImg.scaleToFit(145, 145);
            qrImg.setAlignment(Element.ALIGN_CENTER);
            qrCell.addElement(qrImg);

            Paragraph scanNote = new Paragraph("Scan at Event Entrance", new Font(Font.HELVETICA, 9, Font.BOLD, navy));
            scanNote.setAlignment(Element.ALIGN_CENTER);
            qrCell.addElement(scanNote);
            Paragraph oneTime = new Paragraph("Single-entry verified QR pass", new Font(Font.HELVETICA, 8, Font.NORMAL, slate));
            oneTime.setAlignment(Element.ALIGN_CENTER);
            qrCell.addElement(oneTime);

            body.addCell(qrCell);
            doc.add(body);

            // Footer
            Paragraph footer = new Paragraph(
                    "Organized by " + ticket.getEvent().getOrganizer().getOrganizationName()
                            + "  •  Amount Paid: INR " + ticket.getBooking().getUnitPrice()
                            + "  •  Please carry a valid Student ID card.",
                    new Font(Font.HELVETICA, 8, Font.NORMAL, slate));
            footer.setSpacingBefore(10);
            footer.setAlignment(Element.ALIGN_CENTER);
            doc.add(footer);

            doc.close();
            return out.toByteArray();
        } catch (Exception ex) {
            throw new IllegalStateException("Failed to generate ticket PDF: " + ex.getMessage(), ex);
        }
    }

    private void addField(PdfPCell cell, String label, String value, Font labelFont, Font valueFont) {
        Paragraph l = new Paragraph(label, labelFont);
        l.setSpacingBefore(6);
        cell.addElement(l);
        Paragraph v = new Paragraph(value, valueFont);
        cell.addElement(v);
    }
}
