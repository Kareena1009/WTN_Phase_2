package com.eventflow.services.ticket;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.EncodeHintType;
import com.google.zxing.client.j2se.MatrixToImageWriter;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import com.google.zxing.qrcode.decoder.ErrorCorrectionLevel;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.EnumMap;
import java.util.HexFormat;
import java.util.Map;

@Component
public class QrCodeUtil {

    private final byte[] hmacSecretBytes;

    public QrCodeUtil(@Value("${app.qr.hmac-secret}") String secret) {
        this.hmacSecretBytes = secret.getBytes(StandardCharsets.UTF_8);
    }

    public String signToken(String ticketCode, String bookingCode, Long eventId) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(hmacSecretBytes, "HmacSHA256"));
            String data = ticketCode + "|" + bookingCode + "|" + eventId;
            byte[] hash = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(hash).substring(0, 32).toUpperCase();
        } catch (Exception ex) {
            throw new IllegalStateException("Failed to sign ticket verification token", ex);
        }
    }

    public String generateQrPngBase64(String payload, int size) {
        try {
            byte[] png = generateQrPngBytes(payload, size);
            return "data:image/png;base64," + Base64.getEncoder().encodeToString(png);
        } catch (Exception ex) {
            throw new IllegalStateException("Failed to generate QR code image", ex);
        }
    }

    public byte[] generateQrPngBytes(String payload, int size) {
        try {
            Map<EncodeHintType, Object> hints = new EnumMap<>(EncodeHintType.class);
            hints.put(EncodeHintType.ERROR_CORRECTION, ErrorCorrectionLevel.M);
            hints.put(EncodeHintType.MARGIN, 1);
            hints.put(EncodeHintType.CHARACTER_SET, "UTF-8");

            QRCodeWriter writer = new QRCodeWriter();
            BitMatrix bitMatrix = writer.encode(payload, BarcodeFormat.QR_CODE, size, size, hints);
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            MatrixToImageWriter.writeToStream(bitMatrix, "PNG", out);
            return out.toByteArray();
        } catch (Exception ex) {
            throw new IllegalStateException("Failed to encode QR PNG bytes", ex);
        }
    }
}
