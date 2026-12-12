import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  CONTACT,
  MAX_TRIAL_FIELD_LENGTH,
  TRIAL_STYLE_OPTIONS,
  sanitizeTrialField,
  trackWhatsAppClick,
} from '../data/siteData';
import { SMOKED_FORM } from './trialFormClasses';

export default function TrialBookingForm({
  idPrefix,
  initialStyle,
  cityPlaceholder,
  styleLabel,
  styleLineLabel = 'Dance Style',
  submitLabel,
  onSubmitted,
}) {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [style, setStyle] = useState(initialStyle || TRIAL_STYLE_OPTIONS[0]);
  const [customStyle, setCustomStyle] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialStyle && TRIAL_STYLE_OPTIONS.includes(initialStyle)) {
      setStyle(initialStyle);
    }
  }, [initialStyle]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = sanitizeTrialField(name, MAX_TRIAL_FIELD_LENGTH);
    const cleanCity = sanitizeTrialField(city, MAX_TRIAL_FIELD_LENGTH);
    const cleanStyle = sanitizeTrialField(style, MAX_TRIAL_FIELD_LENGTH);
    const cleanCustomStyle = sanitizeTrialField(customStyle, MAX_TRIAL_FIELD_LENGTH);

    const nextErrors = {};

    if (!cleanName) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!cleanCity) {
      nextErrors.city = 'Please enter your city.';
    }
    if (!cleanStyle) {
      nextErrors.style = 'Please choose a dance style or goal.';
    }
    if (cleanStyle === 'Other' && !cleanCustomStyle) {
      nextErrors.customStyle = 'Please enter your preferred dance style or goal.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    const resolvedStyle =
      cleanStyle === 'Other' ? `Other (${cleanCustomStyle})` : cleanStyle;

    const fullText = [
      "Hi House of Kalakriti! I'd like to book a live online dance trial class.",
      '',
      `Name: ${cleanName}`,
      `City: ${cleanCity}`,
      `${styleLineLabel}: ${resolvedStyle}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
      fullText
    )}`;

    trackWhatsAppClick();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (onSubmitted) {
      onSubmitted();
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3">
      <div>
        <label htmlFor={`${idPrefix}-name`} className={SMOKED_FORM.label}>
          Full Name
        </label>
        <input
          id={`${idPrefix}-name`}
          type="text"
          maxLength={MAX_TRIAL_FIELD_LENGTH}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          placeholder="e.g., Priya Sharma"
          className={SMOKED_FORM.input}
        />
        {errors.name && <p className={SMOKED_FORM.error}>{errors.name}</p>}
      </div>

      <div>
        <label htmlFor={`${idPrefix}-city`} className={SMOKED_FORM.label}>
          Your City
        </label>
        <input
          id={`${idPrefix}-city`}
          type="text"
          maxLength={MAX_TRIAL_FIELD_LENGTH}
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
          }}
          placeholder={cityPlaceholder}
          className={SMOKED_FORM.input}
        />
        {errors.city && <p className={SMOKED_FORM.error}>{errors.city}</p>}
      </div>

      <div>
        <label htmlFor={`${idPrefix}-style`} className={SMOKED_FORM.label}>
          {styleLabel}
        </label>
        <select
          id={`${idPrefix}-style`}
          value={style}
          onChange={(e) => {
            const nextStyle = e.target.value;
            setStyle(nextStyle);
            if (errors.style || errors.customStyle) {
              setErrors((prev) => ({
                ...prev,
                style: undefined,
                customStyle: nextStyle === 'Other' ? prev.customStyle : undefined,
              }));
            }
          }}
          className={SMOKED_FORM.input}
        >
          {TRIAL_STYLE_OPTIONS.map((item) => (
            <option key={item} value={item} className={SMOKED_FORM.option}>
              {item}
            </option>
          ))}
        </select>
        {errors.style && <p className={SMOKED_FORM.error}>{errors.style}</p>}

        {style === 'Other' && (
          <div className="mt-2">
            <input
              id={`${idPrefix}-custom-style`}
              type="text"
              maxLength={MAX_TRIAL_FIELD_LENGTH}
              aria-label="Specify your dance style or goal"
              value={customStyle}
              onChange={(e) => {
                setCustomStyle(e.target.value);
                if (errors.customStyle) {
                  setErrors((prev) => ({ ...prev, customStyle: undefined }));
                }
              }}
              placeholder="e.g., Kathak, Hip-Hop, Kids' Dance"
              className={SMOKED_FORM.input}
            />
            {errors.customStyle && (
              <p className={SMOKED_FORM.error}>{errors.customStyle}</p>
            )}
          </div>
        )}
      </div>

      <button type="submit" className={SMOKED_FORM.submitBtn}>
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span>{submitLabel}</span>
      </button>
    </form>
  );
}
