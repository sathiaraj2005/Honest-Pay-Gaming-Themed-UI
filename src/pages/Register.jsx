import React from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";

/**
 * Simple registration page scaffold.
 * Replace with your payment integration and verification.
 */
export default function Register() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const game = location.state?.game || { title: "Tournament", fee: "—" };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-gradient-to-r from-orange-400 via-yellow-400 to-orange-500 text-white p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="font-bold">HonestPay — Register</div>
          <div>
            <button onClick={() => navigate(-1)} className="bg-white/20 px-3 py-1 rounded">Back</button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-bold">{game.title}</h2>
          <p className="text-sm text-gray-500 mt-1">Register for the tournament and complete payment below.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="p-4 border rounded-lg">
              <div className="text-sm text-gray-600">Fee</div>
              <div className="text-2xl font-bold">₹{game.fee}</div>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="text-sm text-gray-600">Players</div>
              <div className="text-lg">{game.players}</div>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold">Payment (Demo)</h4>
            <div className="mt-4 flex gap-3">
              <button className="px-4 py-2 rounded bg-indigo-600 text-white">Pay with Card (Demo)</button>
              <button className="px-4 py-2 rounded border">Pay with UPI (Demo)</button>
            </div>
            <div className="mt-4 text-sm text-gray-500">This page is a template — integrate your payment provider (Stripe/PayU/CCAvenue) here.</div>
          </div>
        </div>
      </main>
    </div>
  );
}
