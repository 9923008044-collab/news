import React, { useState, useRef, useEffect } from 'react';
import { Upload, Camera, MapPin, Loader2, CheckCircle, Sparkles } from 'lucide-react';
import { GlassCard } from '../shared/GlassCard';
import { PriorityBadge } from '../shared/PriorityBadge';
import { projectId, publicAnonKey } from '../../utils/supabase/info';

interface ReportFormProps {
  onReportSubmitted: (complaintId: string) => void;
}

export function ReportForm({ onReportSubmitted }: ReportFormProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [address, setAddress] = useState('');
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [classification, setClassification] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-detect location on mount
  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = () => {
    setIsGettingLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const coords = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setLocation(coords);

          // Reverse geocoding (simplified)
          const addr = `${coords.lat.toFixed(4)}°N, ${coords.lng.toFixed(4)}°E`;
          setAddress(addr);
          setIsGettingLocation(false);
        },
        () => {
          // Fallback to Madurai location
          const defaultCoords = { lat: 9.9252, lng: 78.1198 };
          setLocation(defaultCoords);
          setAddress('Default Location - Madurai, Tamil Nadu, India');
          setIsGettingLocation(false);
        }
      );
    } else {
      const defaultCoords = { lat: 9.9252, lng: 78.1198 };
      setLocation(defaultCoords);
      setAddress('Default Location - Madurai, Tamil Nadu, India');
      setIsGettingLocation(false);
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!selectedImage || !location) {
      alert('Please upload an image and allow location access');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d6036b4e/reports`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({
            imageData: selectedImage,
            location,
            address
          })
        }
      );

      const result = await response.json();

      if (result.success) {
        setClassification(result.data);
        setTimeout(() => {
          onReportSubmitted(result.data.complaintId);
        }, 2000);
      } else {
        alert('Error submitting report: ' + result.error);
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error('Error submitting report:', error);
      alert('Failed to submit report');
      setIsSubmitting(false);
    }
  };

  if (classification && isSubmitting) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#0F3D2E] via-[#1A5441] to-[#0A2B1F]">
        <GlassCard className="max-w-2xl w-full" glow>
          <div className="text-center space-y-6">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-[#00C896] to-[#00A078] rounded-full flex items-center justify-center animate-bounce shadow-[0_0_40px_rgba(0,200,150,0.4)]">
              <CheckCircle size={48} className="text-white" />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Report Submitted Successfully!
              </h2>
              <p className="text-white/60">
                Your complaint ID: <span className="text-[#00C896] font-mono">{classification.complaintId}</span>
              </p>
            </div>

            <div className="space-y-4 text-left bg-[#00C896]/5 border border-[#00C896]/20 rounded-[20px] p-6">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <Sparkles className="text-[#00C896]" size={20} />
                AI Classification Results
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-white/60 text-sm mb-1">Waste Type</p>
                  <p className="text-white font-semibold text-lg">{classification.classification.type}</p>
                </div>

                <div>
                  <p className="text-white/60 text-sm mb-1">Confidence</p>
                  <p className="text-white font-semibold text-lg">{classification.classification.confidence}%</p>
                </div>

                <div>
                  <p className="text-white/60 text-sm mb-1">Estimated Quantity</p>
                  <p className="text-white font-semibold text-lg">{classification.classification.quantity}</p>
                </div>

                <div>
                  <p className="text-white/60 text-sm mb-1">Priority</p>
                  <PriorityBadge
                    urgency={classification.priority.urgency}
                    score={classification.priority.score}
                  />
                </div>
              </div>

              <div>
                <p className="text-white/60 text-sm mb-1">Suggested Vehicle</p>
                <p className="text-white font-semibold">{classification.suggestedVehicle}</p>
              </div>
            </div>

            <p className="text-white/60 text-sm">
              Redirecting to tracking page...
            </p>
          </div>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F3D2E] via-[#1A5441] to-[#0A2B1F] p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 bg-clip-text text-transparent bg-gradient-to-r from-[#00C896] to-[#7DDCBD]">
            Report Waste Incident
          </h1>
          <p className="text-white/80 text-lg">
            Help make Madurai cleaner with AI-powered waste management
          </p>
        </div>

        <GlassCard className="space-y-6">
          {/* Image Upload */}
          <div>
            <label className="block text-white font-semibold mb-3 text-lg">
              Upload Waste Image
            </label>

            {!selectedImage ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-[#00C896]/30 rounded-[20px] p-12 text-center cursor-pointer transition-all hover:border-[#00C896] hover:bg-[#00C896]/5 hover:shadow-[0_8px_32px_rgba(0,200,150,0.15)]"
              >
                <Upload className="mx-auto text-[#00C896]/60 mb-4" size={48} />
                <p className="text-white/70 mb-2">Click to upload or drag and drop</p>
                <p className="text-white/50 text-sm">PNG, JPG up to 10MB</p>
              </div>
            ) : (
              <div className="relative">
                <img
                  src={selectedImage}
                  alt="Selected waste"
                  className="w-full h-64 object-cover rounded-[20px] shadow-lg"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-[16px] font-semibold transition-colors shadow-lg"
                >
                  Remove
                </button>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageSelect}
              className="hidden"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-white font-semibold mb-3 text-lg">
              Location
            </label>

            <div className="flex items-center gap-3 bg-[#00C896]/5 border border-[#00C896]/20 rounded-[20px] p-4">
              <MapPin className="text-[#00C896]" size={24} />
              <div className="flex-1">
                {isGettingLocation ? (
                  <p className="text-white/60">Detecting location in Madurai...</p>
                ) : (
                  <>
                    <p className="text-white font-semibold">{address}</p>
                    {location && (
                      <p className="text-[#7DDCBD] text-sm">
                        {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                      </p>
                    )}
                  </>
                )}
              </div>
              <button
                onClick={getLocation}
                disabled={isGettingLocation}
                className="px-4 py-2 bg-[#00C896] hover:bg-[#00A078] disabled:bg-white/10 text-white rounded-[16px] font-semibold transition-colors shadow-[0_4px_16px_rgba(0,200,150,0.3)]"
              >
                Refresh
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={!selectedImage || !location || isSubmitting}
            className="w-full py-4 bg-gradient-to-r from-[#00C896] to-[#0F3D2E] hover:from-[#00E5AB] hover:to-[#1A5441] disabled:from-gray-600 disabled:to-gray-700 text-white rounded-[20px] font-bold text-lg transition-all shadow-[0_8px_32px_rgba(0,200,150,0.3)] hover:shadow-[0_12px_48px_rgba(0,200,150,0.5)] disabled:shadow-none flex items-center justify-center gap-3"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" size={24} />
                Analyzing with AI...
              </>
            ) : (
              <>
                <Sparkles size={24} />
                Submit Report
              </>
            )}
          </button>
        </GlassCard>
      </div>
    </div>
  );
}
