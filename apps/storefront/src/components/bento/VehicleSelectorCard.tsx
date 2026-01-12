import { useState } from 'react';
import { motion } from 'framer-motion';
import { Car } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function VehicleSelectorCard() {
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [engine, setEngine] = useState('');

  const makes = ['BMW', 'Mercedes-Benz', 'Audi', 'Porsche', 'Lexus'];
  const models = ['M3', 'M4', 'M5', 'M8', 'X5 M'];
  const engines = ['3.0L I6 Turbo', '4.4L V8 Twin-Turbo', '4.0L V8 Twin-Turbo'];

  return (
    <motion.div
      className="col-span-1 md:col-span-2 row-span-2 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-6 md:p-8 hover:border-neon-red/50 transition-all duration-300 group"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-neon-red/10">
          <Car className="w-6 h-6 text-neon-red" />
        </div>
        <h3 className="font-header text-2xl font-bold text-white">
          Select Your Vehicle
        </h3>
      </div>

      {/* Form */}
      <div className="space-y-4">
        {/* Make */}
        <div className="space-y-2">
          <label className="font-body text-sm font-medium text-white/70">
            Make
          </label>
          <Select value={make} onValueChange={setMake}>
            <SelectTrigger>
              <SelectValue placeholder="Choose make" />
            </SelectTrigger>
            <SelectContent>
              {makes.map((m) => (
                <SelectItem key={m} value={m}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Model */}
        <div className="space-y-2">
          <label className="font-body text-sm font-medium text-white/70">
            Model
          </label>
          <Select value={model} onValueChange={setModel} disabled={!make}>
            <SelectTrigger>
              <SelectValue placeholder="Choose model" />
            </SelectTrigger>
            <SelectContent>
              {models.map((m) => (
                <SelectItem key={m} value={m}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Engine */}
        <div className="space-y-2">
          <label className="font-body text-sm font-medium text-white/70">
            Engine
          </label>
          <Select value={engine} onValueChange={setEngine} disabled={!model}>
            <SelectTrigger>
              <SelectValue placeholder="Choose engine" />
            </SelectTrigger>
            <SelectContent>
              {engines.map((e) => (
                <SelectItem key={e} value={e}>
                  {e}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Submit Button */}
      {make && model && engine && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full mt-6 px-6 py-3 rounded-lg bg-neon-red hover:bg-neon-red/90 text-white font-header font-semibold transition-colors duration-200"
          style={{
            boxShadow: '0 0 20px rgba(239, 68, 68, 0.3)',
          }}
          whileHover={{
            boxShadow: '0 0 30px rgba(239, 68, 68, 0.5)',
          }}
        >
          Find Compatible Parts
        </motion.button>
      )}

      {/* Animated Border */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:animate-border-glow pointer-events-none" />
    </motion.div>
  );
}