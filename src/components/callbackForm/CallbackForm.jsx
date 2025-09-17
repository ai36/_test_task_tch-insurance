import { useState } from 'react';
import styles from './callbackForm.module.css';
import { clsx } from "@/utils";
import { Button } from '@/components';
import { API_URL } from '@/constants';

export const CallbackForm = () => {
  const [value, setValue] = useState("");
  const [isValid, setIsValid] = useState(true);

  const [isLoading, setIsLoading] = useState(false);

  const handleOnChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);

    const phoneRegex = /^[0-9+\-()\s]*$/;
    const isValidPhone =
      phoneRegex.test(newValue) && newValue.replace(/\D/g, "").length >= 10;
    setIsValid(isValidPhone);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading || !isValid || value.trim() === "") return;
    console.log("form_submit_attempt");

    const abortController = new AbortController();
    const timeoutId = setTimeout(() => abortController.abort(), 5000);

    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: value }),
        signal: abortController.signal,
      });
      if (!response.ok) throw new Error("form_submit_fail");
      console.log("form_submit_success");
    } catch (error) {
      console.error("form_submit_fail");
    } finally {
      clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
    <span className={styles.title}>
      <span className={styles.bold}>Don’t have time to call?</span>
      <span>
        Leave your number — we’ll call you back in 2 minutes
      </span>
    </span>

    <label className={styles.label}>
      <span className="visually-hidden">Enter your number here</span>
      <input
        className={clsx(styles.input, !isValid && styles.invalid)}
        type="tel"
        placeholder="Your phone number"
        onChange={handleOnChange}
        value={value}
        required
        autoComplete="off"
      />
      <Button
        type="submit"
        className={styles.button}
        disabled={!isValid || isLoading}
        text="Call me back"
        icon="phone"
        variant="secondary"
      />
    </label>
  </form>
  );
}