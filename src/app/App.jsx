import { useEffect, useMemo, useRef, useState } from 'react';
import { djs, videos, events, reviews } from '../data';
import { NavBar } from '../components/layout/NavBar';
import { HeroSection } from '../components/sections/HeroSection';
import { StatsBar } from '../components/sections/StatsBar';
import { DjSection } from '../components/sections/DjSection';
import { VideoSection } from '../components/sections/VideoSection';
import { EventSection } from '../components/sections/EventSection';
import { ReviewSection } from '../components/sections/ReviewSection';
import { RegisterForm } from '../components/forms/RegisterForm';
import { Footer } from '../components/layout/Footer';
import { BookingModal } from '../components/forms/BookingModal';
import { Toast } from '../components/feedback/Toast';
import { SubmissionHistoryPanel } from '../components/sections/SubmissionHistoryPanel';
import { submissionService } from '../services';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingDjName, setBookingDjName] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [submissionHistory, setSubmissionHistory] = useState([]);
  const toastTimerRef = useRef(null);

  const waveBars = useMemo(() => Array.from({ length: 40 }, (_, id) => ({
    id,
    height: Math.random() * 50 + 8,
    duration: Math.random() * 0.6 + 0.4,
    delay: Math.random() * 0.5,
  })), []);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  useEffect(() => () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
  }, []);

  useEffect(() => {
    let active = true;

    submissionService.getSubmissionHistory().then((history) => {
      if (active) setSubmissionHistory(history);
    });

    return () => {
      active = false;
    };
  }, []);

  const openBooking = (djName) => {
    setBookingDjName(djName);
    setBookingModalOpen(true);
  };

  const scrollToId = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const reloadHistory = async () => {
    const history = await submissionService.getSubmissionHistory();
    setSubmissionHistory(history);
  };

  const handleProfileSubmitted = async (values) => {
    await submissionService.saveProfileSubmission(values);
    await reloadHistory();
  };

  const handleBookingSubmitted = async (values) => {
    await submissionService.saveBookingSubmission(values);
    await reloadHistory();
  };

  const clearHistory = async () => {
    await submissionService.clearSubmissionHistory();
    await reloadHistory();
    showToast('Submission history cleared.');
  };

  return (
    <>
      <NavBar onBook={openBooking} />
      <HeroSection waveBars={waveBars} onRegister={() => scrollToId('register')} onBrowse={() => scrollToId('djs')} />
      <StatsBar />
      <DjSection djs={djs} onBook={openBooking} />
      <VideoSection videos={videos} />
      <EventSection events={events} />
      <ReviewSection reviews={reviews} />
      <RegisterForm onSuccessToast={showToast} onProfileSubmitted={handleProfileSubmitted} />
      <SubmissionHistoryPanel submissions={submissionHistory} onClear={clearHistory} />
      <Footer />

      <BookingModal
        isOpen={bookingModalOpen}
        prefilledDjName={bookingDjName}
        onClose={() => setBookingModalOpen(false)}
        onSubmitSuccess={showToast}
        onBookingSubmitted={handleBookingSubmitted}
      />
      <Toast message={toastMessage} />
    </>
  );
}


