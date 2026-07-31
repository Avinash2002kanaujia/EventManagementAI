import { loadStripe } from "@stripe/stripe-js";

export const stripePromise = loadStripe(
    "pk_test_51RbNT5POs8w2wN56LYFALRB1IyeeIsp67TQwgt2GPZkur10fylb297O3AlQLkL0FnTkudaoUxrE6BvHUJhwl3ZFa00FZ82BJz5"
);