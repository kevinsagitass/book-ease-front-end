import { QueryClient, useMutation, useQuery } from "@tanstack/react-query";
import React, { useEffect } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { cancelBooking, getBookingById } from "../services/BookingService";
import Navbar from "../components/Navbar";
import { Helmet } from "react-helmet-async";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle,
  Clock,
  CreditCard,
  ExternalLink,
  XCircle,
} from "lucide-react";
import { formatCurrency, StatusBadge } from "../helper/ui";
import { format } from "date-fns";
import toast from "react-hot-toast";
import { createPayment } from "../services/PaymentService";

const statusIcon = {
  CONFIRMED: <CheckCircle size={20} className="text-green-500" />,
  CANCELLED: <XCircle size={20} className="text-red-500" />,
  COMPLETED: <CheckCircle size={20} className="text-surface-400" />,
  WAITING_PAYMENT: <AlertCircle size={20} className="text-yellow-500" />,
  PENDING: <Clock size={20} className="text-blue-500" />,
};

function BookingDetailPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const queryClient = new QueryClient();

  const { data, refetch } = useQuery({
    queryKey: ["booking", id],
    queryFn: () => getBookingById(id),
  });
  const booking = data?.data;

  useEffect(() => {
    const result = searchParams.get("payment");
    if (result === "success") {
      toast.success("Payment confirmed! Your booking is now confirmed.");
      refetch();
    } else if (result === "failed") {
      toast.error("Payment failed. Please try again.");
    }
  }, []);

  const payMutation = useMutation({
    mutationFn: () => createPayment(id),
    onSuccess: (res) => {
      const url = res.data.xenditPaymentUrl;
      if (url) window.open(url, "_blank");
      else toast.error("Payment URL not available");
      queryClient.invalidateQueries(["booking", id]);
    },
    onError: (err) => toast.error(err.response?.message || "Payment failed"),
  });

  const cancelMutation = useMutation({
    mutationFn: () => cancelBooking(id),
    onSuccess: () => {
      toast.success("Booking cancelled");
      queryClient.invalidateQueries(["booking", id]);
    },
    onError: (err) => toast.error(err.response?.message || "Cancel failed"),
  });

  const canPay = booking?.status === "WAITING_PAYMENT";
  const canCancel = !["COMPLETED", "CANCELLED"].includes(booking?.status);

  if (!booking)
    return (
      <div className="min-h-screen bg-surface-50">
        <Navbar />
        <div className="text-center py-32 text-surface-800">
          Booking not found.
        </div>
      </div>
    );

  return (
    <>
      <Helmet>
        <title>BookEase - Booking Detail</title>

        <meta name="description" content="BookEase - Booking Detail" />

        <meta property="og:title" content="BookEase - Booking Detail" />
        <meta property="og:description" content="BookEase - Booking Detail" />
      </Helmet>

      <Navbar />

      <div className="min-h-screen bg-surface-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-sm text-surface-800 hover:text-surface-900 mb-6 transition-colors"
          >
            <ArrowLeft size={15} /> Back to dashboard
          </Link>

          <div
            className={`card p-5 mb-5 flex items-center gap-3 ${
              booking.status === "CONFIRMED"
                ? "bg-green-50 border-green-200"
                : booking.status === "CANCELLED"
                  ? "bg-red-50 border-red-200"
                  : booking.status === "WAITING_PAYMENT"
                    ? "bg-yellow-50 border-yellow-200"
                    : "bg-blue-50 border-blue-200"
            }`}
          >
            {statusIcon[booking.status]}

            <div>
              <p className="font-semibold text-surface-900">
                {booking.status === "WAITING_PAYMENT" && "Payment Required"}
                {booking.status === "PENDING" && "Awaiting Confirmation"}
                {booking.status === "CONFIRMED" && "Booking Confirmed!"}
                {booking.status === "COMPLETED" && "Session Completed"}
                {booking.status === "CANCELLED" && "Booking Cancelled"}
              </p>
              <p className="text-sm text-surface-800">
                {booking.status === "WAITING_PAYMENT" &&
                  "Complete your payment to confirm the booking."}
                {booking.status === "PENDING" &&
                  "Your payment is being processed."}
                {booking.status === "CONFIRMED" &&
                  "Your booking has been confirmed. see you soon!"}
                {booking.status === "COMPLETED" &&
                  "Thank you for using our service."}
                {booking.status === "CANCELLED" &&
                  "This booking has been cancelled."}
              </p>
            </div>
            <div className="ml-auto">
              <StatusBadge status={booking.status} />
            </div>
          </div>

          <div className="card p-6 mb-5">
            <div className="flex items-start justify-between mb-4">
              <h2 className="font-semibold text-surface-900">
                Booking Details
              </h2>
              <span className="text-xs text-surface-400 font-mono">
                #{booking.id.slice(-8).toUpperCase()}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-y-4 text-sm">
              <div>
                <p className="text-surface-400 text-xs mb-0.5">Service</p>
                <p className="font-medium text-surface-800">
                  {booking.service.name}
                </p>
              </div>
              <div>
                <p className="text-surface-400 text-xs mb-0.5">Category</p>
                <p className="font-medium text-surface-800">
                  {booking.service.category?.icon}{" "}
                  {booking.service.category?.name}
                </p>
              </div>
              <div>
                <p className="text-surface-400 text-xs mb-0.5">Date</p>
                <p className="font-medium text-surface-800">
                  {format(new Date(booking.bookingDate), "EEE, MMM d, yyyy")}
                </p>
              </div>
              <div>
                <p className="text-surface-400 text-xs mb-0.5">Time</p>
                <p className="font-medium text-surface-800">
                  {booking.slot.startTime} - {booking.slot.endTime}
                </p>
              </div>
              <div>
                <p className="text-surface-400 text-xs mb-0.5">Duration</p>
                <p className="font-medium text-surface-800">
                  {booking.service.duration}
                </p>
              </div>
              <div>
                <p className="text-surface-400 text-xs mb-0.5">Location</p>
                <p className="font-medium text-surface-800">
                  {booking.service.location || "-"}
                </p>
              </div>
              {booking.notes && (
                <div className="col-span-2">
                  <p className="text-surface-400 text-xs mb-0.5">Notes</p>
                  <p className="font-medium text-surface-800">
                    {booking.notes}
                  </p>
                </div>
              )}
              <div className="col-span-2 border-t border-surface-100 pt-4 flex justify-between">
                <span className="font-semibold text-surface-900">
                  Total Amount
                </span>
                <span className="font-bold text-brand-700 text-base">
                  {formatCurrency(booking.totalAmount)}
                </span>
              </div>
            </div>
          </div>

          {booking.payment && (
            <div className="card p-6 mb-5">
              <h2 className="font-semibold text-surface-900 mb-4">Payment</h2>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CreditCard size={16} className="text-surface-400" />
                  <span className="text-sm text-surface-800">
                    {booking.payment.paymentMethod || "Online Payment"}
                  </span>
                </div>
                <StatusBadge status={booking.payment.status} />
              </div>
              {booking.payment.xenditPaymentUrl &&
                booking.payment.status === "UNPAID" && (
                  <a
                    href={booking.payment.xenditPaymentUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 flex items-center justify-center gap-2 btn-primary w-full py-2.5 text-sm"
                  >
                    <ExternalLink size={14} /> Open Payment Page
                  </a>
                )}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            {canPay && (
              <button
                onClick={() => payMutation.mutate()}
                className="btn-primary flex items-center justify-center gap-2 py-3 flex-1"
              >
                <CreditCard size={16} /> Pay Now
              </button>
            )}
            {canCancel && (
              <button
                onClick={() => cancelMutation.mutate()}
                className="btn-secondary flex items-center justify-center gap-2 py-3 flex-1 sm:flex-none text-red-600 border-red-200 hover:bg-red-50"
              >
                <XCircle size={16} /> Cancel Booking
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default BookingDetailPage;
