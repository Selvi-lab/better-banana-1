
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  Image as ImageIcon,
  Upload,
  Trash2,
  Save,
  Eye,
  Power,
} from "lucide-react";

import "./hero-banner.css";

const DEFAULT_HEADING = "NATURE IN EVERY THREAD";
const DEFAULT_SUBHEADING =
  "Discover handmade banana fibre creations.";

const STORAGE_KEYS = {
  enabled: "banafibre_hero_enabled",
  heading: "banafibre_hero_heading",
  subheading: "banafibre_hero_subheading",
  image: "banafibre_hero_image",
};

// Compress the uploaded image before saving it in localStorage.
function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();

      image.onload = () => {
        const maxWidth = 1600;
        const scale = Math.min(1, maxWidth / image.width);

        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);

        const context = canvas.getContext("2d");

        if (!context) {
          reject(new Error("Could not process this image."));
          return;
        }

        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);

        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };

      image.onerror = () => reject(new Error("Invalid image file."));
      image.src = reader.result;
    };

    reader.onerror = () => reject(new Error("Could not read image."));
    reader.readAsDataURL(file);
  });
}

export default function HeroBannerPage() {
  const fileInputRef = useRef(null);

  const [enabled, setEnabled] = useState(true);
  const [heading, setHeading] = useState(DEFAULT_HEADING);
  const [subheading, setSubheading] = useState(DEFAULT_SUBHEADING);
  const [bannerImage, setBannerImage] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const savedStatus = localStorage.getItem(STORAGE_KEYS.enabled);
    const savedHeading = localStorage.getItem(STORAGE_KEYS.heading);
    const savedSubheading = localStorage.getItem(STORAGE_KEYS.subheading);
    const savedImage = localStorage.getItem(STORAGE_KEYS.image);

    if (savedStatus !== null) {
      setEnabled(savedStatus === "true");
    }

    if (savedHeading !== null) {
      setHeading(savedHeading);
    }

    if (savedSubheading !== null) {
      setSubheading(savedSubheading);
    }

    if (savedImage !== null) {
      setBannerImage(savedImage);
    }
  }, []);

  async function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setMessage("Image size must be less than 10 MB.");
      event.target.value = "";
      return;
    }

    try {
      setMessage("Processing image...");
      const compressedImage = await compressImage(file);
      setBannerImage(compressedImage);
      setMessage("Image selected. Click Save Settings to apply it.");
    } catch (error) {
      setMessage(error.message || "Unable to process image.");
    }
  }

  function removeImage() {
    setBannerImage("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setMessage("Image removed. Click Save Settings to confirm.");
  }

  
function saveSettings() {
  setSaving(true);
  setMessage("");

  try {
    localStorage.setItem(
      "banafibre_hero_enabled",
      String(enabled)
    );

    localStorage.setItem(
      "banafibre_hero_heading",
      heading
    );

    localStorage.setItem(
      "banafibre_hero_subheading",
      subheading
    );

    if (bannerImage) {
      localStorage.setItem(
        "banafibre_hero_image",
        bannerImage
      );
    } else {
      localStorage.removeItem("banafibre_hero_image");
    }

    // Notify homepage Hero component immediately
    window.dispatchEvent(
      new Event("banafibre-hero-settings-updated")
    );

    setMessage("Hero banner settings saved successfully!");
  } catch (error) {
    setMessage(
      "Unable to save. Please choose a smaller image or clear browser storage."
    );
  } finally {
    setSaving(false);
  }
}


  return (
    <main className="hero-admin-page">
      <div className="hero-admin-topbar">
        <Link href="/admin" className="hero-back-link">
          <ArrowLeft size={17} />
          <span>Dashboard</span>
        </Link>

        <span className="hero-admin-tag">BANAFIBRE ADMIN</span>
      </div>

      <div className="hero-page-heading">
        <div>
          <p className="hero-eyebrow">HOMEPAGE SETTINGS</p>
          <h1>Hero Banner</h1>
          <p>Manage your homepage banner image, heading and visibility.</p>
        </div>

        <div className="hero-heading-icon">
          <ImageIcon size={29} />
        </div>
      </div>

      <div className="hero-settings-layout">
        <section className="hero-settings-card">
          <div className="hero-card-title">
            <div>
              <h2>Banner Settings</h2>
              <p>Update the content displayed on your storefront.</p>
            </div>
            <ImageIcon size={21} />
          </div>

          <div className="hero-toggle-row">
            <div className="hero-toggle-info">
              <span className="hero-toggle-icon">
                <Power size={18} />
              </span>

              <div>
                <strong>Show hero banner on homepage</strong>
                <small>
                  {enabled
                    ? "Your homepage banner is enabled."
                    : "Your homepage banner is currently hidden."}
                </small>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={enabled}
              className={`hero-switch ${enabled ? "is-enabled" : ""}`}
              onClick={() => setEnabled(!enabled)}
            >
              <span />
            </button>
          </div>

          <div className="hero-form-group">
            <label htmlFor="hero-heading">Main Heading</label>
            <input
              id="hero-heading"
              type="text"
              value={heading}
              maxLength={100}
              onChange={(event) => setHeading(event.target.value)}
              placeholder="Enter main heading"
            />
          </div>

          <div className="hero-form-group">
            <label htmlFor="hero-subheading">Subheading</label>
            <textarea
              id="hero-subheading"
              rows={3}
              value={subheading}
              maxLength={250}
              onChange={(event) => setSubheading(event.target.value)}
              placeholder="Enter banner description"
            />
          </div>

          <div className="hero-form-group">
            <label>Hero Banner Image</label>

            <div className="hero-upload-area">
              {bannerImage ? (
                <div className="hero-image-preview">
                  <img src={bannerImage} alt="Hero banner preview" />
                  <span className="hero-image-badge">
                    <Eye size={14} />
                    Image Preview
                  </span>
                </div>
              ) : (
                <div className="hero-empty-upload">
                  <span>
                    <ImageIcon size={32} />
                  </span>
                  <strong>No banner image selected</strong>
                  <small>Upload a JPG, PNG or WebP image</small>
                </div>
              )}

              <div className="hero-upload-actions">
                <button
                  type="button"
                  className="hero-upload-btn"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={17} />
                  {bannerImage ? "Change Image" : "Upload Image"}
                </button>

                {bannerImage && (
                  <button
                    type="button"
                    className="hero-remove-btn"
                    onClick={removeImage}
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageChange}
                hidden
              />

              <small className="hero-upload-help">
                Recommended: wide landscape image, maximum 10 MB.
              </small>
            </div>
          </div>

          <button
            type="button"
            className="hero-save-btn"
            onClick={saveSettings}
            disabled={saving}
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Settings"}
          </button>

          {message && (
            <p className="hero-message" role="status">
              {message}
            </p>
          )}
        </section>

        <section className="hero-preview-card">
          <div className="hero-card-title">
            <div>
              <h2>Live Preview</h2>
              <p>Preview of your banner content.</p>
            </div>
            <Eye size={21} />
          </div>

          <div className="hero-store-preview">
            {bannerImage && (
              <img
                className="hero-store-preview-image"
                src={bannerImage}
                alt=""
              />
            )}

            <div className="hero-store-preview-overlay" />

            <div className="hero-store-preview-content">
              <span>NATURE IN EVERY THREAD</span>
              <h2>{heading || DEFAULT_HEADING}</h2>
              <p>{subheading || DEFAULT_SUBHEADING}</p>
              <span className="hero-preview-button">EXPLORE COLLECTION</span>
            </div>

            {!enabled && (
              <div className="hero-disabled-overlay">
                Banner is OFF
              </div>
            )}
          </div>

          <p className="hero-preview-note">
            This is an admin preview. Save your settings to store the changes.
          </p>
        </section>
      </div>
    </main>
  );
}
