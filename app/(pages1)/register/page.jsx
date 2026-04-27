'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { z } from 'zod';
import {
  User,
  Mail,
  Phone,
  Ticket,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Info,
  X,
  Check,
  Zap,
  AlertTriangle,
  ArrowRight,
  Loader2,
  Copy,
  CopyCheck,
  Sparkles,
  LogIn,
} from 'lucide-react';
import './register.css';

// ══ ZOD SCHEMA ══
const registerSchema = z.object({
  name: z.string().min(1, 'Name is required').min(3, 'Name must be at least 3 characters').max(60, 'Name too long'),
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  phone_number: z
    .string()
    .min(1, 'Phone number is required')
    .min(10, 'Enter a valid phone number')
    .max(15, 'Phone number too long')
    .regex(/^[0-9+\-\s()]+$/, 'Only digits and +, -, spaces allowed'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Must contain at least one number')
    .regex(/[^a-zA-Z0-9]/, 'Must contain at least one special character'),
  password_confirmation: z.string().min(1, 'Please confirm your password'),
  referral_by: z.string().optional(),
  terms: z.boolean().refine((val) => val === true, 'You must accept the terms'),
}).refine((data) => data.password === data.password_confirmation, {
  message: "Passwords don't match",
  path: ['password_confirmation'],
});

// ══ PASSWORD STRENGTH ══
const getPasswordStrength = (password) => {
  if (password.length === 0) return { score: 0, label: '', level: '' };
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;
  if (score <= 1) return { score: 1, label: 'Weak', level: 'weak' };
  if (score <= 2) return { score: 2, label: 'Medium', level: 'medium' };
  return { score: 4, label: 'Strong', level: 'strong' };
};

// ══ TOAST ICONS ══
const toastIconMap = {
  success: <CheckCircle2 size={18} strokeWidth={2} />,
  error:   <XCircle     size={18} strokeWidth={2} />,
  info:    <Info        size={18} strokeWidth={2} />,
};

// ══ TOAST COMPONENT ══
const Toast = ({ toasts, removeToast }) => (
  <div className="toastContainer">
    {toasts.map((t) => (
      <div key={t.id} className={`toast toast--${t.type} ${t.exiting ? 'toast--exit' : 'toast--enter'}`}>
        <span className="toastIcon">{toastIconMap[t.type]}</span>
        <div className="toastBody">
          <p className="toastTitle">{t.title}</p>
          {t.message && <p className="toastMsg">{t.message}</p>}
        </div>
        <button className="toastClose" onClick={() => removeToast(t.id)} aria-label="Close">
          <X size={13} strokeWidth={2.5} />
        </button>
        <div className="toastProgress" style={{ animationDuration: `${t.duration}ms` }} />
      </div>
    ))}
  </div>
);

// ══ USE TOAST HOOK ══
const useToast = () => {
  const [toasts, setToasts] = useState([]);
  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, exiting: true } : t)));
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 350);
  }, []);
  const addToast = useCallback(({ type = 'info', title, message, duration = 4000 }) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, type, title, message, duration, exiting: false }]);
    setTimeout(() => removeToast(id), duration);
    return id;
  }, [removeToast]);
  return { toasts, addToast, removeToast };
};

// ══ COPY BUTTON ══
const CopyBtn = ({ value }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };
  return (
    <button
      type="button"
      className={`copyBtn ${copied ? 'copied' : ''}`}
      onClick={handleCopy}
      aria-label="Copy to clipboard"
    >
      {copied
        ? <><CopyCheck size={15} strokeWidth={2.5} /><span>Copied!</span></>
        : <><Copy size={15} strokeWidth={2.5} /><span>Copy</span></>}
    </button>
  );
};

// ══ SUCCESS MODAL ══
const SuccessModal = ({ data, onClose }) => {
  useCallback(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div className="modalOverlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="successModal">

        {/* Top gradient line */}
        <div className="modalTopLine" />

        {/* Sparkle icon */}
        <div className="successIconWrap">
          <div className="successIconRing">
            <Sparkles size={34} strokeWidth={1.8} />
          </div>
          {/* Floating particles */}
          <div className="particle p1" />
          <div className="particle p2" />
          <div className="particle p3" />
          <div className="particle p4" />
        </div>

        {/* Heading */}
        <div className="successHead">
          <h2 className="successTitle">
            Account <span>Created!</span>
          </h2>
          <p className="successSubtitle">
            Welcome, <strong>{data.name}</strong>! Save your credentials below — you&apos;ll need them to log in.
          </p>
        </div>

        {/* Credentials */}
        <div className="credentialsBox">

          {/* Referral Code */}
          <div className="credItem">
            <div className="credMeta">
              <Ticket size={13} strokeWidth={2.5} className="credIcon" />
              <span className="credLabel">Your Referral Code</span>
            </div>
            <div className="credValueRow">
              <span className="credValue refCode">{data.referral_code}</span>
              <CopyBtn value={data.referral_code} />
            </div>
          </div>

          <div className="credDivider" />

          {/* Password */}
          <div className="credItem">
            <div className="credMeta">
              <Lock size={13} strokeWidth={2.5} className="credIcon" />
              <span className="credLabel">Your Password</span>
            </div>
            <div className="credValueRow">
              <span className="credValue passValue">{data.password}</span>
              <CopyBtn value={data.password} />
            </div>
          </div>

        </div>

        {/* Warning note */}
        <div className="saveNote">
          <AlertTriangle size={13} strokeWidth={2.5} />
          <span>Screenshot or copy these — this popup won&apos;t appear again.</span>
        </div>

        {/* Actions */}
        <div className="successActions">
          <Link href="/login" className="loginNowBtn">
            <LogIn size={16} strokeWidth={2.5} />
            Login Now
          </Link>
          <button className="dismissBtn" onClick={onClose}>
            Dismiss
          </button>
        </div>

      </div>
    </div>
  );
};

// ══ MAIN PAGE ══
export default function RegisterPage() {
  const { toasts, addToast, removeToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone_number: '',
    password: '',
    password_confirmation: '',
    referral_by: '',
    terms: false,
  });
  const [errors, setErrors]             = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm]   = useState(false);
  const [loading, setLoading]           = useState(false);
  const [successData, setSuccessData]   = useState(null); // triggers modal

  const passwordStrength = getPasswordStrength(formData.password);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleBlur = (e) => {
  const { name } = e.target;
  // Validate only this field on blur
  const result = registerSchema.safeParse(formData);
  if (!result.success) {
    const fieldErrors = {};
    result.error.errors.forEach((err) => {
      if (err.path[0] === name && !fieldErrors[name]) {
        fieldErrors[name] = err.message;
      }
    });
    if (fieldErrors[name]) {
      setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
    }
  }
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const result = registerSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0];
        if (!fieldErrors[field]) fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      addToast({ type: 'error', title: 'Please fix the errors below', duration: 3500 });
      return;
    }

    setLoading(true);
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '');
      const payload = {
        name:                  result.data.name,
        email:                 result.data.email,
        phone_number:          result.data.phone_number,
        password:              result.data.password,
        password_confirmation: result.data.password_confirmation,
        ...(result.data.referral_by ? { referral_by: result.data.referral_by } : {}),
      };

      const res  = await fetch(`${baseUrl}/register`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || data.status === false) {
        if (data.errors && typeof data.errors === 'object') {
          const backendErrors = {};
          Object.entries(data.errors).forEach(([field, msgs]) => {
            backendErrors[field] = Array.isArray(msgs) ? msgs[0] : msgs;
          });
          setErrors(backendErrors);
        }
        addToast({
          type:     'error',
          title:    'Registration failed',
          message:  data.message || 'Please check the highlighted fields.',
          duration: 5000,
        });
        return;
      }

      // ── Show success modal with credentials ──
      setSuccessData({
        name:          data.user?.name  || result.data.name,
        referral_code: data.user?.referral_code || data.referral_code || '—',
        password:      result.data.password,
      });

      // Reset form
      setFormData({
        name: '', email: '', phone_number: '', password: '',
        password_confirmation: '', referral_by: '', terms: false,
      });

    } catch {
      addToast({
        type:     'error',
        title:    'Network error',
        message:  'Could not reach the server. Please check your connection.',
        duration: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="registerPage">
      <Toast toasts={toasts} removeToast={removeToast} />

      <div className="ambient" />
      <div className="gridBg" />
      <div className="orb orb1" />
      <div className="orb orb2" />

      {/* ══ SUCCESS MODAL ══ */}
      {successData && (
        <SuccessModal
          data={successData}
          onClose={() => setSuccessData(null)}
        />
      )}

      <div className="registerWrapper">

        {/* ══ LEFT PANEL ══ */}
        <div className="registerLeft">
          <div className="leftTop">
            <Link href="/" className="logoWrap">
              <div className="logoIcon">
                <Zap size={20} strokeWidth={2.5} />
              </div>
              <span className="logoText">Nexus</span>
            </Link>

            <h2 className="leftHeading">
              Join thousands of <span>creators</span> &amp; builders
            </h2>
            <p className="leftDesc">
              Create your free account and unlock the full power of our platform. No credit card required.
            </p>

            <div className="featureList">
              {[
                'Access 50+ premium tools instantly',
                'Collaborate with your team in real-time',
                'Unlimited projects & workspaces',
                '99.9% uptime guarantee',
              ].map((feat, i) => (
                <div className="featItem" key={i}>
                  <div className="featCheck"><Check size={11} strokeWidth={3} /></div>
                  <span className="featText">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="leftBottom">
            <div className="testiMini">
              <p className="testiMiniText">
                &ldquo;Setting up was effortless. Within minutes I was deploying features I thought would take weeks.&rdquo;
              </p>
              <div className="testiMiniAuthor">
                <div className="testiMiniAv"><User size={16} strokeWidth={2} /></div>
                <div>
                  <div className="testiMiniName">Aryan Mehta</div>
                  <div className="testiMiniRole">Senior Dev @ TechCorp</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ══ RIGHT PANEL ══ */}
        <div className="registerRight">
          <div className="formHead">
            <h1 className="formTitle">Create Account</h1>
            <p className="formSubtitle">
              Already have one? <Link href="/login">Sign in here</Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="form" noValidate>

            {/* Full Name */}
            <div className="fieldWrap">
              <label className="fieldLabel">Full Name</label>
              <div className="inputWrap">
                <span className="inputIcon"><User size={15} strokeWidth={2} /></span>
                <input
                  type="text" name="name" placeholder="Enter Your Name"
                  value={formData.name} onChange={handleChange}
                  className={`fieldInput${errors.name ? ' error' : ''}`}
                  autoComplete="name"
                   onBlur={handleBlur}
                />
              </div>
              {errors.name && <span className="fieldError"><AlertTriangle size={12} strokeWidth={2.5} /> {errors.name}</span>}
            </div>

            {/* Email */}
            <div className="fieldWrap">
              <label className="fieldLabel">Email Address</label>
              <div className="inputWrap">
                <span className="inputIcon"><Mail size={15} strokeWidth={2} /></span>
                <input
                  type="email" name="email" placeholder="your@example.com"
                  value={formData.email} onChange={handleChange}
                  className={`fieldInput${errors.email ? ' error' : ''}`}
                  autoComplete="email"
                   onBlur={handleBlur}
                />
              </div>
              {errors.email && <span className="fieldError"><AlertTriangle size={12} strokeWidth={2.5} /> {errors.email}</span>}
            </div>

            {/* Phone & Referral Row */}
            <div className="formRow">
              <div className="fieldWrap">
                <label className="fieldLabel">Phone Number</label>
                <div className="inputWrap">
                  <span className="inputIcon"><Phone size={15} strokeWidth={2} /></span>
                  <input
                    type="tel" name="phone_number" placeholder="9898989898"
                    value={formData.phone_number} onChange={handleChange}
                    className={`fieldInput${errors.phone_number ? ' error' : ''}`}
                    autoComplete="tel"
                     onBlur={handleBlur}
                  />
                </div>
                {errors.phone_number && <span className="fieldError"><AlertTriangle size={12} strokeWidth={2.5} /> {errors.phone_number}</span>}
              </div>

              <div className="fieldWrap">
                <label className="fieldLabel">
                  Referral Code <span className="fieldOptional">(optional)</span>
                </label>
                <div className="inputWrap">
                  <span className="inputIcon"><Ticket size={15} strokeWidth={2} /></span>
                  <input
                    type="text" name="referral_by" placeholder="REF090909"
                    value={formData.referral_by} onChange={handleChange}
                    className={`fieldInput${errors.referral_by ? ' error' : ''}`}
                    autoComplete="off"
                     onBlur={handleBlur}
                  />
                </div>
                {errors.referral_by && <span className="fieldError"><AlertTriangle size={12} strokeWidth={2.5} /> {errors.referral_by}</span>}
              </div>
            </div>

            {/* Password */}
            <div className="fieldWrap">
              <label className="fieldLabel">Password</label>
              <div className="inputWrap">
                <span className="inputIcon"><Lock size={15} strokeWidth={2} /></span>
                <input
                  type={showPassword ? 'text' : 'password'} name="password"
                  placeholder="Create a strong password"
                  value={formData.password} onChange={handleChange}
                  className={`fieldInput${errors.password ? ' error' : ''}`}
                  autoComplete="new-password"
                   onBlur={handleBlur}
                />
                <button type="button" className="eyeBtn" onClick={() => setShowPassword((p) => !p)}>
                  {showPassword ? <EyeOff size={16} strokeWidth={2} /> : <Eye size={16} strokeWidth={2} />}
                </button>
              </div>
              {formData.password && (
                <>
                  <div className="strengthBar">
                    {[1, 2, 3, 4].map((seg) => (
                      <div key={seg} className={`strengthSeg ${seg <= passwordStrength.score ? passwordStrength.level : ''}`} />
                    ))}
                  </div>
                  <span className={`strengthLabel ${passwordStrength.level}`}>{passwordStrength.label} password</span>
                </>
              )}
              {errors.password && <span className="fieldError"><AlertTriangle size={12} strokeWidth={2.5} /> {errors.password}</span>}
            </div>

            {/* Confirm Password */}
            <div className="fieldWrap">
              <label className="fieldLabel">Confirm Password</label>
              <div className="inputWrap">
                <span className="inputIcon"><Lock size={15} strokeWidth={2} /></span>
                <input
                  type={showConfirm ? 'text' : 'password'} name="password_confirmation"
                  placeholder="Re-enter your password"
                  value={formData.password_confirmation} onChange={handleChange}
                  className={`fieldInput${errors.password_confirmation ? ' error' : ''}`}
                  autoComplete="new-password"
                   onBlur={handleBlur}
                />
                <button type="button" className="eyeBtn" onClick={() => setShowConfirm((p) => !p)}>
                  {showConfirm ? <EyeOff size={16} strokeWidth={2} /> : <Eye size={16} strokeWidth={2} />}
                </button>
              </div>
              {errors.password_confirmation && <span className="fieldError"><AlertTriangle size={12} strokeWidth={2.5} /> {errors.password_confirmation}</span>}
            </div>

            {/* Terms */}
            <div className="fieldWrap">
              <label className="checkWrap">
                <input type="checkbox" name="terms" checked={formData.terms} onChange={handleChange} />
                <div className="customCheck">{formData.terms && <Check size={11} strokeWidth={3} />}</div>
                <span className="checkLabel">
                  I agree to the <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>
                </span>
              </label>
              {errors.terms && <span className="fieldError"><AlertTriangle size={12} strokeWidth={2.5} /> {errors.terms}</span>}
            </div>

            {/* Submit */}
            <button type="submit" className="submitBtn" disabled={loading}>
              {loading
                ? <><Loader2 size={17} strokeWidth={2.5} className="spinnerIcon" /> Creating Account...</>
                : <>Create Account <ArrowRight size={17} strokeWidth={2.5} className="btnArrow" /></>}
            </button>

            <div className="orDivider">
              <div className="orLine" /><span className="orText">*</span><div className="orLine" />
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}