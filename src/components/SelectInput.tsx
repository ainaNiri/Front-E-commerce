import { register } from 'module';
import { ChangeEventHandler, useState } from 'react';
import { FieldError } from 'react-hook-form';

type Option = {
  label: string;
  value: string;
};

type SelectInputProps = {
  options: Option[];
  label: string;
  className?: string;
  register: any;
  name: string;
  error?: FieldError;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
};

export default function SelectInput({ options, label, className, register, name, error, onChange }: SelectInputProps) {

  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-xs text-gray-500">{label}</label>
      <select 
        className={`ring-[1.5px] ring-gray-300 p-2 rounded-md text-sm w-full ${className}`}
        onChange={onChange}
        defaultValue=""
        {...register(name)}
      >
        <option value="" disabled>
          -- Choose a category --
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {
        error?.message && (
          <p className="text-xs text-red-400">{error.message.toString()}</p>
        )
      }
    </div>
  );
}