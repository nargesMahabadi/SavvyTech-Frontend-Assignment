import React, { useRef } from "react";
import { Field, ErrorMessage, useFormikContext } from "formik";
import DatePicker, { DateObject } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import gregorian from "react-date-object/calendars/gregorian";
import gregorian_en from "react-date-object/locales/gregorian_en";

type ItemFormValues = {
  title: string;
  subtitle: string;
  createdDate: string;
};

type FormikFieldProps = {
  name: keyof ItemFormValues;
  label: string;
  type?: "text" | "date";
  calendarType?: "gregorian" | "jalali";
  className?: string;
  placeholder?: string;
};

export const FormikField: React.FC<FormikFieldProps> = ({
  name,
  label,
  type = "text",
  calendarType = "gregorian",
  className = "",
  placeholder = "",
}) => {
  const { values, setFieldValue, errors, touched } =
    useFormikContext<ItemFormValues>();

  const datePickerRef = useRef<React.ElementRef<typeof DatePicker> | null>(
    null
  );

  const calendar = calendarType === "jalali" ? persian : gregorian;
  const locale = calendarType === "jalali" ? persian_fa : gregorian_en;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  const hasError = Boolean(touched[name] && errors[name]);
  const baseInputClass = `w-full border-b-[3px]  py-2 mt-1 focus:outline-none ${
    hasError
      ? "border-rose-700 focus:border-rose-800"
      : "border-neutral-300 focus:border-cyan-600"
  } ${className}`;
  return (
    <div className="flex flex-col items-start w-full min-h-24 relative">
      <label htmlFor={name} className="font-medium">
        {label}
      </label>

      {type === "date" ? (
        <div className="relative w-full">
          <DatePicker
            ref={datePickerRef}
            calendar={calendar}
            locale={locale}
            value={values[name] || ""}
            onChange={(date: DateObject | null) => {
              setFieldValue(name, date ? date.format("YYYY-MM-DD") : "");
              datePickerRef.current?.closeCalendar();
            }}
            format="YYYY-MM-DD"
            inputClass={`!${baseInputClass}`}
            containerClassName={prefersDark ? "dark-calendar" : ""}
            placeholder={placeholder}
          />
        </div>
      ) : (
        <Field
          name={name}
          type={type}
          className={baseInputClass}
          placeholder={placeholder}
        />
      )}
      {values[name] && (
        <button
          type="button"
          onClick={() => {
            setFieldValue(name, "");
            datePickerRef.current?.closeCalendar();
          }}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-700 cursor-pointer"
        >
          ✕
        </button>
      )}
      <ErrorMessage
        name={name}
        component="div"
        className="text-rose-800 dark:text-rose-400 text-sm mt-1"
      />
    </div>
  );
};
