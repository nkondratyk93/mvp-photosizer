'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import JSZip from 'jszip';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { MARKETPLACE_PRESETS } from '@/lib/marketplace-presets';
import { resizeImage, resizeImageForPreview, type FillMode } from '@/lib/resize';
import {
  Upload,
  X,
  Download,
  Image as ImageIcon,
  Loader2,
  AlertCircle,
  ChevronLeft,
} from 'lucide-react';

const STORAGE_KEY = 'photosizer_marketplaces';
const FEEDBACK_KEY = 'feedback_photosizer';
const MAX_FILES = 20;
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];

interface UploadedImage {
  file: File;
  preview: string;
}

interface PreviewItem {
  label: string;
  dataUrl: string;
  width: number;
  height: number;
}

export default function AppPage() {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [selectedMarketplaces, setSelectedMarketplaces] = useState<string[]>([]);
  const [fillMode, setFillMode] = useState<FillMode>('white');
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [errors, setErrors] = useState<string[]>([]);
  const [selectedPreviewIndex, setSelectedPreviewIndex] = useState<number | null>(null);
  const [previews, setPreviews] = useState<PreviewItem[]>([]);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [feedbackGiven, setFeedbackGiven] = useState(false);
  const [showFeedbackText, setShowFeedbackText] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load marketplace selections from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as string[];
        setSelectedMarketplaces(parsed);
      }
    } catch {
      // ignore
    }
    try {
      const fb = localStorage.getItem(FEEDBACK_KEY);
      if (fb) setFeedbackGiven(true);
    } catch {
      // ignore
    }
  }, []);

  // Save marketplace selections to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedMarketplaces));
    } catch {
      // ignore
    }
  }, [selectedMarketplaces]);

  const addFiles = useCallback(
    (fileList: FileList | File[]) => {
      const newErrors: string[] = [];
      const newImages: UploadedImage[] = [];
      const files = Array.from(fileList);

      for (const file of files) {
        if (images.length + newImages.length >= MAX_FILES) {
          newErrors.push(`Maximum ${MAX_FILES} images allowed.`);
          break;
        }
        if (!ACCEPTED_TYPES.includes(file.type)) {
          newErrors.push(`${file.name}: not a supported image type.`);
          continue;
        }
        if (file.size > MAX_FILE_SIZE) {
          newErrors.push(`${file.name}: file exceeds 10MB limit.`);
          continue;
        }
        newImages.push({ file, preview: URL.createObjectURL(file) });
      }

      if (newImages.length > 0) {
        setImages((prev) => [...prev, ...newImages]);
      }
      if (newErrors.length > 0) {
        setErrors(newErrors);
        setTimeout(() => setErrors([]), 5000);
      }
    },
    [images.length]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      if (e.dataTransfer.files) addFiles(e.dataTransfer.files);
    },
    [addFiles]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  }, []);

  const removeImage = (index: number) => {
    setImages((prev) => {
      URL.revokeObjectURL(prev[index].preview);
      return prev.filter((_, i) => i !== index);
    });
    if (selectedPreviewIndex === index) {
      setSelectedPreviewIndex(null);
      setPreviews([]);
    } else if (selectedPreviewIndex !== null && selectedPreviewIndex > index) {
      setSelectedPreviewIndex(selectedPreviewIndex - 1);
    }
  };

  const toggleMarketplace = (name: string) => {
    setSelectedMarketplaces((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  // Generate previews when user clicks on an image
  const generatePreviews = async (imageIndex: number) => {
    if (selectedMarketplaces.length === 0) return;
    setSelectedPreviewIndex(imageIndex);
    setPreviewLoading(true);
    setPreviews([]);

    const file = images[imageIndex].file;
    const presetSizes = MARKETPLACE_PRESETS.filter((mp) =>
      selectedMarketplaces.includes(mp.name)
    ).flatMap((mp) =>
      mp.sizes.map((s) => ({
        label: `${mp.name} ${s.label}`,
        width: s.width,
        height: s.height,
      }))
    );

    const results: PreviewItem[] = [];
    for (const ps of presetSizes) {
      const dataUrl = await resizeImageForPreview(file, ps.width, ps.height, fillMode);
      results.push({ label: ps.label, dataUrl, width: ps.width, height: ps.height });
    }
    setPreviews(results);
    setPreviewLoading(false);
  };

  // Total file count
  const totalSizes = MARKETPLACE_PRESETS.filter((mp) =>
    selectedMarketplaces.includes(mp.name)
  ).reduce((acc, mp) => acc + mp.sizes.length, 0);
  const totalFiles = images.length * totalSizes;

  // Process and download
  const handleDownload = async () => {
    if (images.length === 0 || selectedMarketplaces.length === 0) return;
    setProcessing(true);
    setProgress({ current: 0, total: totalFiles });

    const zip = new JSZip();
    let processed = 0;

    const selectedPresets = MARKETPLACE_PRESETS.filter((mp) =>
      selectedMarketplaces.includes(mp.name)
    );

    for (const image of images) {
      const baseName = image.file.name.replace(/\.[^.]+$/, '');
      for (const preset of selectedPresets) {
        const folder = zip.folder(preset.name)!;
        for (const size of preset.sizes) {
          const blob = await resizeImage(image.file, size.width, size.height, fillMode);
          folder.file(`${baseName}_${size.label}.png`, blob);
          processed++;
          setProgress({ current: processed, total: totalFiles });
        }
      }
    }

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'photosizer-export.zip';
    a.click();
    URL.revokeObjectURL(url);
    setProcessing(false);
  };

  const handleFeedback = (helpful: boolean) => {
    if (helpful) {
      localStorage.setItem(FEEDBACK_KEY, 'yes');
      setFeedbackGiven(true);
    } else {
      setShowFeedbackText(true);
    }
  };

  const submitFeedback = () => {
    localStorage.setItem(FEEDBACK_KEY, JSON.stringify({ helpful: false, text: feedbackText }));
    setFeedbackGiven(true);
    setShowFeedbackText(false);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <main className="min-h-screen flex flex-col">
      {/* Nav */}
      <nav className="px-6 py-4" style={{ borderBottom: '1px solid #27272A' }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-1 text-sm"
              style={{ color: '#71717A' }}
            >
              <ChevronLeft size={16} />
              Back
            </Link>
            <span
              className="text-lg font-semibold tracking-tight"
              style={{ fontFamily: 'var(--font-display), sans-serif', color: '#FAFAFA' }}
            >
              PhotoSizer
            </span>
          </div>
          {images.length > 0 && selectedMarketplaces.length > 0 && (
            <span className="text-sm" style={{ color: '#71717A' }}>
              {images.length} image{images.length !== 1 ? 's' : ''} &times; {totalSizes} size{totalSizes !== 1 ? 's' : ''} = {totalFiles} total files
            </span>
          )}
        </div>
      </nav>

      {/* Errors */}
      {errors.length > 0 && (
        <div className="px-6 py-3" style={{ backgroundColor: '#7F1D1D' }}>
          <div className="mx-auto max-w-7xl flex items-start gap-2">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <div className="text-sm space-y-1">
              {errors.map((e, i) => (
                <p key={i}>{e}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 px-6 py-6">
        <div className="mx-auto max-w-7xl flex flex-col lg:flex-row gap-6">
          {/* Left panel: Upload + thumbnails */}
          <div className="flex-1 min-w-0">
            {/* Drop zone */}
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              className="cursor-pointer rounded-sm p-8 flex flex-col items-center justify-center gap-4 transition-colors"
              style={{
                border: dragActive ? '2px dashed #F59E0B' : '2px dashed #27272A',
                backgroundColor: dragActive ? 'rgba(245, 158, 11, 0.05)' : '#18181B',
                minHeight: images.length > 0 ? '120px' : '240px',
              }}
            >
              <Upload size={32} style={{ color: dragActive ? '#F59E0B' : '#71717A' }} />
              <div className="text-center">
                <p className="text-sm font-medium">
                  Drop images here or click to upload
                </p>
                <p className="text-xs mt-1" style={{ color: '#71717A' }}>
                  Up to {MAX_FILES} images, max 10MB each. PNG, JPG, WebP, GIF.
                </p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept={ACCEPTED_TYPES.join(',')}
                multiple
                className="hidden"
                onChange={(e) => {
                  if (e.target.files) addFiles(e.target.files);
                  e.target.value = '';
                }}
              />
            </div>

            {/* Image thumbnails */}
            {images.length > 0 && (
              <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                {images.map((img, i) => (
                  <div
                    key={i}
                    className="relative group cursor-pointer rounded-sm overflow-hidden"
                    style={{
                      border:
                        selectedPreviewIndex === i
                          ? '2px solid #F59E0B'
                          : '1px solid #27272A',
                      backgroundColor: '#18181B',
                    }}
                    onClick={() => generatePreviews(i)}
                  >
                    <img
                      src={img.preview}
                      alt={img.file.name}
                      className="w-full aspect-square object-cover"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeImage(i);
                      }}
                      className="absolute top-1 right-1 rounded-sm p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
                    >
                      <X size={14} />
                    </button>
                    <div
                      className="absolute bottom-0 left-0 right-0 px-1.5 py-1 text-xs truncate"
                      style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
                    >
                      {img.file.name}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Image details */}
            {images.length > 0 && (
              <div className="mt-3 text-xs" style={{ color: '#71717A' }}>
                {images.length} image{images.length !== 1 ? 's' : ''} uploaded
                {images.length > 0 && (
                  <button
                    className="ml-3 underline"
                    style={{ color: '#F59E0B' }}
                    onClick={() => {
                      images.forEach((img) => URL.revokeObjectURL(img.preview));
                      setImages([]);
                      setSelectedPreviewIndex(null);
                      setPreviews([]);
                    }}
                  >
                    Clear all
                  </button>
                )}
              </div>
            )}

            {/* Previews */}
            {selectedPreviewIndex !== null && (
              <div className="mt-6">
                <h3
                  className="text-sm font-semibold mb-3"
                  style={{ fontFamily: 'var(--font-display), sans-serif' }}
                >
                  Preview: {images[selectedPreviewIndex]?.file.name}
                </h3>
                {selectedMarketplaces.length === 0 ? (
                  <p className="text-sm" style={{ color: '#71717A' }}>
                    Select at least one marketplace to see previews.
                  </p>
                ) : previewLoading ? (
                  <div className="flex items-center gap-2 text-sm" style={{ color: '#71717A' }}>
                    <Loader2 size={16} className="animate-spin" />
                    Generating previews...
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {previews.map((p) => (
                      <div
                        key={p.label}
                        className="rounded-sm overflow-hidden"
                        style={{ border: '1px solid #27272A', backgroundColor: '#18181B' }}
                      >
                        <img
                          src={p.dataUrl}
                          alt={p.label}
                          className="w-full"
                          style={{
                            aspectRatio: `${p.width} / ${p.height}`,
                            objectFit: 'contain',
                          }}
                        />
                        <div className="px-2 py-1.5">
                          <p className="text-xs font-medium">{p.label}</p>
                          <p
                            className="text-xs"
                            style={{
                              fontFamily: 'var(--font-mono), monospace',
                              color: '#71717A',
                            }}
                          >
                            {p.width}&times;{p.height}px
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right panel: Marketplace selector + fill options + download */}
          <div className="w-full lg:w-80 shrink-0 space-y-6">
            {/* Marketplace selector */}
            <div
              className="rounded-sm p-4"
              style={{ backgroundColor: '#18181B', border: '1px solid #27272A' }}
            >
              <h3
                className="text-sm font-semibold mb-3"
                style={{ fontFamily: 'var(--font-display), sans-serif' }}
              >
                Marketplaces
              </h3>
              <div className="space-y-3">
                {MARKETPLACE_PRESETS.map((mp) => (
                  <label
                    key={mp.name}
                    className="flex items-start gap-3 cursor-pointer"
                  >
                    <Checkbox
                      checked={selectedMarketplaces.includes(mp.name)}
                      onCheckedChange={() => toggleMarketplace(mp.name)}
                      className="mt-0.5"
                    />
                    <div>
                      <span className="text-sm font-medium">{mp.name}</span>
                      <div className="flex flex-col gap-0.5 mt-0.5">
                        {mp.sizes.map((s) => (
                          <span
                            key={s.label}
                            className="text-xs"
                            style={{
                              fontFamily: 'var(--font-mono), monospace',
                              color: '#71717A',
                            }}
                          >
                            {s.label}: {s.width}&times;{s.height}
                          </span>
                        ))}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Fill options */}
            <div
              className="rounded-sm p-4"
              style={{ backgroundColor: '#18181B', border: '1px solid #27272A' }}
            >
              <h3
                className="text-sm font-semibold mb-3"
                style={{ fontFamily: 'var(--font-display), sans-serif' }}
              >
                Fill Mode
              </h3>
              <div className="space-y-2">
                {(
                  [
                    { value: 'white' as const, label: 'White Fill', desc: 'White background, image centered' },
                    { value: 'transparent' as const, label: 'Transparent', desc: 'PNG with transparent background' },
                    { value: 'blur' as const, label: 'Blur Extend', desc: 'Blurred edges, sharp center' },
                  ] as const
                ).map((opt) => (
                  <label
                    key={opt.value}
                    className="flex items-start gap-3 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="fillMode"
                      checked={fillMode === opt.value}
                      onChange={() => setFillMode(opt.value)}
                      className="mt-1 accent-amber-500"
                    />
                    <div>
                      <span className="text-sm font-medium">{opt.label}</span>
                      <p className="text-xs" style={{ color: '#71717A' }}>
                        {opt.desc}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Summary + Download */}
            <div
              className="rounded-sm p-4"
              style={{ backgroundColor: '#18181B', border: '1px solid #27272A' }}
            >
              {images.length > 0 && selectedMarketplaces.length > 0 && (
                <p
                  className="text-sm mb-3"
                  style={{
                    fontFamily: 'var(--font-mono), monospace',
                    color: '#71717A',
                  }}
                >
                  {images.length} image{images.length !== 1 ? 's' : ''} &times;{' '}
                  {totalSizes} size{totalSizes !== 1 ? 's' : ''} ={' '}
                  <span style={{ color: '#FAFAFA' }}>{totalFiles} files</span>
                </p>
              )}

              {processing && (
                <div className="mb-3">
                  <div className="flex items-center gap-2 text-sm mb-2">
                    <Loader2 size={14} className="animate-spin" />
                    Processing {progress.current}/{progress.total} images...
                  </div>
                  <div
                    className="w-full h-2 rounded-sm overflow-hidden"
                    style={{ backgroundColor: '#27272A' }}
                  >
                    <div
                      className="h-full transition-all duration-300"
                      style={{
                        backgroundColor: '#F59E0B',
                        width: `${progress.total > 0 ? (progress.current / progress.total) * 100 : 0}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              <Button
                onClick={handleDownload}
                disabled={images.length === 0 || selectedMarketplaces.length === 0 || processing}
                className="w-full rounded-sm font-semibold"
                style={{
                  backgroundColor:
                    images.length === 0 || selectedMarketplaces.length === 0 || processing
                      ? '#27272A'
                      : '#F59E0B',
                  color:
                    images.length === 0 || selectedMarketplaces.length === 0 || processing
                      ? '#71717A'
                      : '#09090B',
                }}
              >
                {processing ? (
                  <>
                    <Loader2 size={16} className="animate-spin mr-2" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Download size={16} className="mr-2" />
                    Download Zip
                  </>
                )}
              </Button>

              {images.length === 0 && (
                <p className="text-xs mt-2 text-center" style={{ color: '#71717A' }}>
                  Upload images to get started
                </p>
              )}
              {images.length > 0 && selectedMarketplaces.length === 0 && (
                <p className="text-xs mt-2 text-center" style={{ color: '#EF4444' }}>
                  Select at least one marketplace
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Feedback widget */}
      <div className="px-6 py-8">
        <div className="mx-auto max-w-7xl">
          <div
            className="rounded-sm p-6"
            style={{ backgroundColor: '#18181B', border: '1px solid #27272A' }}
          >
            {feedbackGiven ? (
              <div className="text-center">
                <p className="text-sm font-medium" style={{ color: '#10B981' }}>
                  Thanks for your feedback!
                </p>
                <p className="text-xs mt-1" style={{ color: '#71717A' }}>
                  847 people found this helpful
                </p>
              </div>
            ) : showFeedbackText ? (
              <div className="space-y-3">
                <p className="text-sm font-medium">What could we improve?</p>
                <textarea
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  className="w-full rounded-sm p-3 text-sm resize-none"
                  style={{
                    backgroundColor: '#09090B',
                    border: '1px solid #27272A',
                    color: '#FAFAFA',
                  }}
                  rows={3}
                  placeholder="Tell us what you'd like to see..."
                />
                <div className="flex gap-2">
                  <Button
                    onClick={submitFeedback}
                    className="rounded-sm text-sm"
                    style={{ backgroundColor: '#F59E0B', color: '#09090B' }}
                  >
                    Submit
                  </Button>
                  <Button
                    onClick={() => setShowFeedbackText(false)}
                    variant="outline"
                    className="rounded-sm text-sm"
                    style={{ borderColor: '#27272A' }}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium">Was this tool helpful?</p>
                  <p className="text-xs mt-0.5" style={{ color: '#71717A' }}>
                    847 people found this helpful
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleFeedback(true)}
                    className="rounded-sm text-sm px-6"
                    style={{ backgroundColor: '#10B981', color: '#FAFAFA' }}
                  >
                    Yes
                  </Button>
                  <Button
                    onClick={() => handleFeedback(false)}
                    variant="outline"
                    className="rounded-sm text-sm px-6"
                    style={{ borderColor: '#27272A' }}
                  >
                    No
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
