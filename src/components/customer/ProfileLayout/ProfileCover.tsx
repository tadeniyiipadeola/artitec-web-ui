/**
 * ProfileCover - Reusable cover media component
 * Supports YouTube videos, uploaded videos, and image carousels
 */

'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Camera, Film, X, ChevronLeft, ChevronRight, Play, ImageIcon } from 'lucide-react';
import { ProfileCoverMedia } from '@/types/profile';

interface ProfileCoverProps {
  coverMedia: ProfileCoverMedia;
  canEdit: boolean;
  onImagesChange?: (files: File[]) => void;
  onVideoChange?: (file: File) => void;
}

export default function ProfileCover({
  coverMedia,
  canEdit,
  onImagesChange,
  onVideoChange,
}: ProfileCoverProps) {
  const [showCarousel, setShowCarousel] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [videoPlayer, setVideoPlayer] = useState<any>(null);
  const [coverSlideIndex, setCoverSlideIndex] = useState(0);

  // Upload states
  const [coverImages, setCoverImages] = useState<string[]>([]);
  const [selectedCoverFiles, setSelectedCoverFiles] = useState<File[]>([]);
  const [coverVideo, setCoverVideo] = useState<string | null>(null);
  const [selectedVideoFile, setSelectedVideoFile] = useState<File | null>(null);

  const playerInitialized = useRef(false);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const hasVideo = coverMedia.type === 'video' || coverMedia.type === 'both';
  const hasImages = coverMedia.type === 'images' || coverMedia.type === 'both';
  const displayImages = coverImages.length > 0 ? coverImages : (coverMedia.images || []);

  // Get YouTube video ID
  const getYouTubeVideoId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const videoId = hasVideo && coverMedia.videoType === 'youtube' && coverMedia.video
    ? getYouTubeVideoId(coverMedia.video)
    : null;

  // Load YouTube IFrame API
  useEffect(() => {
    if (hasVideo && coverMedia.videoType === 'youtube' && videoId && !playerInitialized.current) {
      // Check if API is already loaded
      if (!(window as any).YT) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
      }

      // Create player when API is ready
      const initPlayer = () => {
        const playerElement = document.getElementById('youtube-cover-player');
        if (playerElement && (window as any).YT && (window as any).YT.Player && !playerInitialized.current) {
          try {
            const player = new (window as any).YT.Player('youtube-cover-player', {
              videoId: videoId,
              playerVars: {
                autoplay: 1,
                mute: 1,
                controls: 0,
                modestbranding: 1,
                rel: 0,
                showinfo: 0,
              },
              events: {
                onStateChange: (event: any) => {
                  if (event.data === 0) {
                    setVideoEnded(true);
                    setShowCarousel(true);
                  }
                },
              },
            });
            setVideoPlayer(player);
            playerInitialized.current = true;
          } catch (error) {
            console.error('Error creating YouTube player:', error);
          }
        }
      };

      const timer = setTimeout(() => {
        if ((window as any).YT) {
          initPlayer();
        } else {
          (window as any).onYouTubeIframeAPIReady = initPlayer;
        }
      }, 100);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [hasVideo, coverMedia.videoType, videoId]);

  // Auto-carousel effect
  useEffect(() => {
    if (showCarousel && displayImages.length > 1) {
      const interval = setInterval(() => {
        setCoverSlideIndex((prev) => {
          const nextIndex = (prev + 1) % displayImages.length;
          if (nextIndex === 0 && hasVideo) {
            setShowCarousel(false);
            setVideoEnded(false);
            if (videoPlayer) {
              videoPlayer.playVideo();
            }
          }
          return nextIndex;
        });
      }, 4000);

      return () => clearInterval(interval);
    }
  }, [showCarousel, displayImages.length, hasVideo, videoPlayer]);

  // Handle cover image upload
  const handleCoverImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const filesArray = Array.from(files);
      setSelectedCoverFiles(filesArray);
      const newImages: string[] = [];
      filesArray.forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newImages.push(reader.result as string);
          if (newImages.length === filesArray.length) {
            setCoverImages(newImages);
            if (onImagesChange) {
              onImagesChange(filesArray);
            }
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  // Handle cover video upload
  const handleCoverVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedVideoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverVideo(reader.result as string);
        if (onVideoChange) {
          onVideoChange(file);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Clear cover selections
  const clearCoverSelections = () => {
    setSelectedCoverFiles([]);
    setCoverImages([]);
    setSelectedVideoFile(null);
    setCoverVideo(null);
    if (coverInputRef.current) coverInputRef.current.value = '';
    if (videoInputRef.current) videoInputRef.current.value = '';
  };

  return (
    <div className="h-96 w-full bg-gradient-to-r from-slate-900 via-[#1e293b] to-slate-800 relative overflow-hidden group border-b-2 border-brand-400">
      {/* YouTube Video Player */}
      {!coverVideo && hasVideo && coverMedia.videoType === 'youtube' && videoId && (
        <div
          id="youtube-cover-player"
          className={`absolute inset-0 w-full h-full pointer-events-none opacity-85 transition-opacity duration-500 ${
            showCarousel ? 'opacity-0 invisible' : 'opacity-85 visible'
          }`}
          style={{ backgroundColor: '#000' }}
        />
      )}

      {/* Uploaded Video Player */}
      {coverVideo && (
        <div className={`absolute inset-0 transition-opacity duration-500 ${
          showCarousel ? 'opacity-0 invisible' : 'opacity-85 visible'
        }`}>
          <video
            src={coverVideo}
            className="w-full h-full object-cover"
            controls
            autoPlay
            muted
            loop
          />
        </div>
      )}

      {/* Image Carousel */}
      {hasImages && displayImages.length > 0 && (
        <div className={`absolute inset-0 transition-opacity duration-500 ${
          showCarousel ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}>
          {displayImages.map((image: string, index: number) => (
            <div
              key={index}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
                index === coverSlideIndex ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ backgroundImage: `url(${image})` }}
            />
          ))}

          {/* Carousel Navigation */}
          {displayImages.length > 1 && (
            <>
              <button
                onClick={() => setCoverSlideIndex((prev) => (prev - 1 + displayImages.length) % displayImages.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 backdrop-blur-md hover:bg-black/40 text-white p-2 rounded-full transition-colors z-10 pointer-events-auto"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => setCoverSlideIndex((prev) => (prev + 1) % displayImages.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 backdrop-blur-md hover:bg-black/40 text-white p-2 rounded-full transition-colors z-10 pointer-events-auto"
              >
                <ChevronRight size={20} />
              </button>

              {/* Dots Indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {displayImages.map((_, idx) => (
                  <div
                    key={idx}
                    className={`w-2 h-2 rounded-full transition-all ${
                      idx === coverSlideIndex ? 'bg-white w-6' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Toggle Buttons */}
      {hasVideo && hasImages && (
        <>
          {!showCarousel && (
            <div className="absolute top-4 right-4 flex gap-2 z-20 pointer-events-auto">
              <button
                onClick={() => setShowCarousel(true)}
                className="bg-black/50 backdrop-blur-md hover:bg-black/60 text-white text-xs font-medium px-3 py-1.5 rounded-lg border border-white/20 flex items-center gap-2 transition-colors"
              >
                <ImageIcon size={14} />
                View Photos
              </button>
            </div>
          )}

          {showCarousel && hasVideo && (
            <div className="absolute top-4 right-4 flex gap-2 z-20 pointer-events-auto">
              <button
                onClick={() => {
                  setShowCarousel(false);
                  setVideoEnded(false);
                  if (videoPlayer) {
                    videoPlayer.playVideo();
                  }
                }}
                className="bg-black/50 backdrop-blur-md hover:bg-black/60 text-white text-xs font-medium px-3 py-1.5 rounded-lg border border-white/20 flex items-center gap-2 transition-colors"
              >
                <Play size={14} />
                Play Video
              </button>
            </div>
          )}
        </>
      )}

      {/* Edit Controls */}
      {canEdit && (
        <>
          {/* File Inputs */}
          <input
            ref={coverInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleCoverImageChange}
            className="hidden"
          />
          <input
            ref={videoInputRef}
            type="file"
            accept="video/*"
            onChange={handleCoverVideoChange}
            className="hidden"
          />

          {/* Edit Buttons */}
          <div className="absolute bottom-4 right-4 flex gap-2 z-20 pointer-events-auto">
            <button
              onClick={() => coverInputRef.current?.click()}
              className="bg-black/30 backdrop-blur-md hover:bg-black/40 text-white text-xs font-medium px-3 py-1.5 rounded-md border border-white/10 flex items-center gap-2 transition-colors"
            >
              <Camera size={14} />
              Add Photos
            </button>
            <button
              onClick={() => videoInputRef.current?.click()}
              className="bg-black/30 backdrop-blur-md hover:bg-black/40 text-white text-xs font-medium px-3 py-1.5 rounded-md border border-white/10 flex items-center gap-2 transition-colors"
            >
              <Film size={14} />
              Add Video
            </button>
          </div>

          {/* Selected Files Preview */}
          {(selectedCoverFiles.length > 0 || selectedVideoFile) && (
            <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md rounded-lg shadow-lg p-3 max-w-xs z-20 pointer-events-auto">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-semibold text-gray-900">Selected Files</h4>
                <button
                  onClick={clearCoverSelections}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={14} />
                </button>
              </div>

              {selectedCoverFiles.length > 0 && (
                <div className="mb-2">
                  <div className="flex items-center gap-2 text-xs text-gray-600 mb-1">
                    <ImageIcon size={12} />
                    <span className="font-medium">{selectedCoverFiles.length} Image{selectedCoverFiles.length > 1 ? 's' : ''}</span>
                  </div>
                  <div className="space-y-1 max-h-32 overflow-y-auto">
                    {selectedCoverFiles.map((file, idx) => (
                      <div key={idx} className="text-xs text-gray-500 truncate bg-gray-50 px-2 py-1 rounded">
                        {file.name}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedVideoFile && (
                <div>
                  <div className="flex items-center gap-2 text-xs text-gray-600 mb-1">
                    <Film size={12} />
                    <span className="font-medium">Video</span>
                  </div>
                  <div className="text-xs text-gray-500 truncate bg-gray-50 px-2 py-1 rounded">
                    {selectedVideoFile.name}
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}
