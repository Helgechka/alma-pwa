import { Link, useNavigate } from 'react-router';
import { useEffect, useRef, useState, useCallback } from 'react';
import { Button } from '@/shared/ui/button';

function QrScan() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const navigate = useNavigate();

  const stopCamera = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
  }, []);

  const handleDetected = useCallback((rawValue: string) => {
    stopCamera();
    try {
      const url = new URL(rawValue);
      // Ожидаем ссылку вида .../enterRoom/CODE
      const match = url.pathname.match(/\/enterRoom\/([A-Z0-9]+)/i);
      if (match) {
        navigate(`/enterRoom/${match[1]}`);
        return;
      }
    } catch {
      // не URL — возможно просто код
    }
    // Если просто 4-символьный код
    if (/^[A-Z0-9]{4}$/i.test(rawValue.trim())) {
      navigate('/', { state: { scannedCode: rawValue.trim().toUpperCase() } });
      return;
    }
    navigate('/', { state: { scannedCode: rawValue } });
  }, [navigate, stopCamera]);

  useEffect(() => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setError('Камера недоступна на этом устройстве');
      return;
    }
    if (!('BarcodeDetector' in window)) {
      setError('Браузер не поддерживает сканирование QR-кодов');
      return;
    }

    const detector = new (window as unknown as { BarcodeDetector: new (opts: object) => { detect: (src: HTMLCanvasElement) => Promise<{ rawValue: string }[]> } }).BarcodeDetector({ formats: ['qr_code'] });

    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      .then(stream => {
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
          setScanning(true);
        }
      })
      .catch(() => setError('Нет доступа к камере. Разрешите доступ в настройках браузера.'));

    const tick = async () => {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video || !canvas || video.readyState < 2) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height);

      try {
        const codes = await detector.detect(canvas);
        if (codes.length > 0) {
          handleDetected(codes[0].rawValue);
          return;
        }
      } catch {
        // детектор ещё не готов
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => stopCamera();
  }, [handleDetected, stopCamera]);

  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-4 text-center border-2 border-primary rounded-[20px] p-6">
          <div className="text-base text-gray/70">{error}</div>
          <Link to="/">
            <Button>Вернуться</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-4">
      <p className="text-sm text-gray/50">Наведите камеру на QR-код</p>
      <div className="relative rounded-[24px] overflow-hidden border-2 border-primary/40 w-full max-w-sm aspect-square bg-black">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          playsInline
          muted
        />
        {/* Рамка-прицел */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-48 h-48 border-2 border-white/60 rounded-[16px]" />
        </div>
        {scanning && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs text-white/70">
            Сканирование...
          </div>
        )}
      </div>
      <canvas ref={canvasRef} className="hidden" />
      <Link to="/">
        <Button variant="outline">Отмена</Button>
      </Link>
    </div>
  );
}

export default QrScan;
