"use client";

import { Select } from "antd";
import { useState } from "react";
import { Field } from "react-final-form";
import { EyeOutlined, EyeInvisibleOutlined, CheckCircleOutlined } from '@ant-design/icons'
import { Link } from "react-router-dom";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import EditorField from "./Editor";
interface Option {
  label: string;
  value: string | number;
}

interface FormFieldProps {
  name: string;
  label?: string;
  component:
  | "input"
  | "textarea"
  | "select"
  | "checkbox"
  | "radio"
  | "multi-select"
  | "password"
  | "multi-checkbox"
  | "editor"
  | "color";
  validate?: (value: any) => string | undefined;
  type?: string; // input type
  options?: Option[]; // select / radio
  className?: string;
  classNameLabel?: string;
  classNameCheckBox?: string;
  labelCheckbox?: string
  placeholder?: string
  forgetPassword?: boolean
  instance?: any,
  checkAI?: boolean
  disabled?: boolean
  row?: number;
  onChangeData?: (data?: any) => void,
  children?: (props: {
    input: any;
    meta: any;
  }) => React.ReactNode;
}

export default function FormField({
  name,
  label,
  component,
  type,
  labelCheckbox,
  options = [],
  className = "",
  classNameLabel = "",
  classNameCheckBox = "",
  placeholder,
  forgetPassword,
  checkAI,
  row,
  instance,
  disabled,
  validate,
  children,
  onChangeData,
}: FormFieldProps) {
  const [show, setShown] = useState<boolean>(false)

  return (
    <Field type={type} initialValue={instance} name={name} validate={validate}>
      {({ input, meta }) => (
        <div className="flex flex-col gap-1 mb-1">
          <div className="flex justify-between items-center">
            {label && <label className={`${classNameLabel} font-medium`}>{label}</label>}
            {checkAI && <label className='text-green-500 font-bold text-[10px] bg-green-100 px-2 py-1 rounded-md'><CheckCircleOutlined className="mr-1" /> Đã điền xong</label>}
          </div>
          {children ? (
            children({ input, meta })
          ) : (
            <>
              {/* ----- INPUT ----- */}
              {component === "input" && (
                <div>
                  <input
                    {...input}
                    type={type || "text"}
                    disabled={disabled}
                    placeholder={placeholder}
                    className={`border p-2 rounded ${className}`}
                  />
                </div>

              )}

              {/* ---- INPUT PASSWORD ----- */}
              {component === 'password' && (
                <div className=" relative">
                  <input
                    {...input}
                    type={show ? 'text' : 'password'}
                    className={`${className} pr-[32px]`}
                    placeholder={placeholder || ''}
                  // value={field?.value || ''}
                  // onChange={(event) => field?.change(event.target.value)}
                  />
                  <span
                    onClick={(e) => {
                      setShown(!show)
                    }}
                    className="absolute top-[17px] right-[10px] cursor-pointer flex items-center justify-center"
                  >
                    {show ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                  </span>
                </div>
              )}

              {/* ----- TEXTAREA ----- */}
              {component === "textarea" && (
                <textarea
                  {...input}
                  disabled={disabled}
                  rows={row ? row : 6}
                  placeholder={placeholder}
                  className={`border p-2 rounded ${className}`}
                />
              )}

              {component === "editor" && (
                <>
                  <EditorField
                    value={input.value}
                    onChange={input.onChange}
                  />
                </>
              )}

              {/* ----- SELECT ----- */}
              {component === "select" && (
                <Select
                  {...input}
                  disabled={disabled}
                  value={options?.some(o => o.value === input.value)
                    ? input.value
                    : options?.[0]?.value}
                  onChange={value => {
                    input.onChange(value)
                    onChangeData?.(value)
                  }

                  }
                  className={className}
                  placeholder={placeholder}
                  options={options.map(o => ({
                    label: o.label,
                    value: o.value,
                  }))}
                />
              )}

              {/* ----- MULTIPLE SELECT ----- */}
              {component === "multi-select" && (
                <select
                  multiple
                  {...input}
                  value={input.value || []}
                  onChange={(e) =>
                    input.onChange(
                      Array.from(e.target.selectedOptions, (opt) => opt.value)
                    )
                  }
                  className={`border p-2 rounded ${className}`}
                >
                  {options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              )}

              {/* ----- RADIO GROUP ----- */}
              {component === "radio" && (
                <div className="flex gap-4">
                  {options.map((o) => (
                    <label key={o.value} className="flex items-center gap-2">
                      <input
                        type="radio"
                        {...input}
                        checked={input.value === o.value}
                        value={o.value}
                      />
                      {o.label}
                    </label>
                  ))}
                </div>
              )}

              {/* ----- CHECKBOX ----- */}
              {component === "checkbox" && (
                <div className={`${forgetPassword && 'flex items-center justify-between'}`}>
                  <label className={`${className} flex items-center gap-2`}>
                    <input type="checkbox" className="cursor-pointer" {...input} checked={input.value || false} />
                    {labelCheckbox}
                  </label>
                  {forgetPassword &&
                    <div>
                      <Link to={'/submit-email'} className='text-blue-500 hover:underline'>
                        Quên mật khẩu?
                      </Link>
                    </div>
                  }
                </div>
              )}

              {component === "multi-checkbox" && (
                <div className={classNameCheckBox}>
                  {options?.map((option) => {
                    const values: string[] = input.value || [];
                    const checked = values.includes(option.value as any);

                    return (
                      <label
                        key={option.value}
                        className={`flex items-center gap-2 cursor-pointer ${className}`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            if (checked) {
                              input.onChange(
                                values.filter(v => v !== option.value)
                              );
                            } else {
                              input.onChange([...values, option.value]);
                            }
                          }}
                        />
                        {option.label}
                      </label>
                    );
                  })}
                </div>
              )

              }

              {/* {color} */}
              {component === "color" && (
                <div>
                  <input
                    {...input}
                    type={type || "color"}
                    placeholder={placeholder}
                    className={`h-10 w-full p-1 cursor-pointer rounded-md border border-gray-300 ${className}`}
                  />
                </div>
              )}
            </>
          )}
          {meta.error && meta.submitFailed && (
            <p className="text-red-500 text-sm">{meta.error}</p>
          )}
        </div>
      )}
    </Field>
  );
}