export type PaymentData = {
    cardNumber: string;
    expiryMonth: string;
    expiryYear: string;
    cvv: string;
    nameOnCard: string;
    country: string;
};

export const paymentData: PaymentData = {
    cardNumber: "4542 9931 9292 2293",
    expiryMonth: "12",
    expiryYear: "30",
    cvv: "123",
    nameOnCard: "QA Test Buyer",
    country: "Singapore",
};
