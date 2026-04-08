import { useEffect, useState } from "react";

function Tracking() {
  const steps = [
    "Order Placed",
    "Packed",
    "Out for Delivery",
    "Delivered"
  ];

  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) return prev + 1;
        clearInterval(timer);
        return prev;
      });
    }, 2000); // updates every 2 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={styles.container}>
      <h2>🚚 Live Delivery Tracking</h2>

      {steps.map((step, index) => (
        <div key={index} style={styles.step}>
          <span style={{
            color: index <= currentStep ? "green" : "gray",
            fontWeight: "bold"
          }}>
            {index <= currentStep ? "✔ " : "○ "}
            {step}
          </span>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    textAlign: "center"
  },
  step: {
    margin: "15px",
    fontSize: "18px"
  }
};

export default Tracking;