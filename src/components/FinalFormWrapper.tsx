import React from "react";
import { Form as RFFForm } from "react-final-form";
import Button from "./Button";

interface FinalFormWrapperProps {
  onSubmit: (values: any, form: any) => void;
  validate?: (values: any) => any; 
  children?: React.ReactNode;
  labelButton?: any;
  classNameButton?: string
  initialValues?: Record<string, any>;
  loading?: boolean
  idButton?: string
}

const RFF: any = RFFForm; // <-- ép sang any để tránh lỗi typing

export default function FinalFormWrapper({ onSubmit, children, labelButton, classNameButton, initialValues, loading, idButton, validate }: FinalFormWrapperProps) {
  return (
    <RFF
      onSubmit={onSubmit}
      validate= {validate}
      initialValues={initialValues}
      render={({ handleSubmit }: any) => (
        <form onSubmit={handleSubmit} className="">
          {children}
          <Button idButton={idButton} loading={loading} handleSubmit={handleSubmit} className={`${classNameButton} mt-8 bg-blue-600 text-white px-4 py-2 rounded-lg text-center flex items-center gap-2`} label={labelButton}></Button>
        </form>
      )}
    />
  );
}