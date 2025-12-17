
// This service simulates a real backend API
// It adds random failures to test error handling

const DELAY_MS = 1500;

export interface ValidationResponse {
  success: boolean;
  message: string;
  transactionId?: string;
}

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const MockBackend = {
  // Simulate validating a payment with a provider (e.g., Telebirr)
  verifyPayment: async (phoneNumber: string, amount: number, provider: string): Promise<ValidationResponse> => {
    console.log(`Connecting to ${provider} gateway...`);
    await sleep(DELAY_MS);

    // 1. Security Check Simulation
    if (Math.random() < 0.1) {
      throw new Error("SECURITY_RISK: Unusual traffic detected from your IP.");
    }

    // 2. Server Error Simulation
    if (Math.random() < 0.1) {
      throw new Error("GATEWAY_TIMEOUT: The payment provider is not responding.");
    }

    // 3. Validation Logic
    const cleanPhone = phoneNumber.replace(/\D/g, '');
    
    // Fail if number doesn't look like Ethiopian mobile
    if (!cleanPhone.startsWith('9') && !cleanPhone.startsWith('09') && !cleanPhone.startsWith('251')) {
      return {
        success: false,
        message: "Invalid Phone Number Format. Must be a valid Ethiopian mobile number."
      };
    }

    // Simulate Payment Success
    return {
      success: true,
      message: "Payment Verified",
      transactionId: `TXN-${Date.now()}-${Math.floor(Math.random() * 1000)}`
    };
  },

  // Simulate checking user session status
  checkSession: async (userId: string) => {
    await sleep(500);
    if (!userId) throw new Error("UNAUTHORIZED: Access denied.");
    return { status: 'active', lastSeen: new Date() };
  }
};
