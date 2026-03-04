import { useState, type FormEvent } from 'react';
import Modal from './Modal';
import { useCreateOrder } from '../hooks';
import type { CreateOrderRequest } from '../types';

interface CreateOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreateOrderModal({ isOpen, onClose }: CreateOrderModalProps) {
  const [formData, setFormData] = useState<CreateOrderRequest>({
    order_number: '',
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    description: '',
    total_amount: 0,
    delivery_date: '',
  });

  const createOrder = useCreateOrder();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      await createOrder.mutateAsync(formData);

      // Reset form and close modal
      setFormData({
        order_number: '',
        customer_name: '',
        customer_email: '',
        customer_phone: '',
        description: '',
        total_amount: 0,
        delivery_date: '',
      });
      onClose();
    } catch (error) {
      console.error('Error creating order:', error);
    }
  };

  const handleChange = (field: keyof CreateOrderRequest, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Nueva Orden" size="lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Error display */}
        {createOrder.isError && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="text-sm text-red-800">Error al crear la orden. Por favor, intenta nuevamente.</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Order Number */}
          <div>
            <label htmlFor="order_number" className="block text-sm font-medium text-gray-700 mb-2">
              Número de Orden <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="order_number"
              required
              value={formData.order_number}
              onChange={(e) => handleChange('order_number', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="ORD-001"
            />
          </div>

          {/* Customer Name */}
          <div>
            <label htmlFor="customer_name" className="block text-sm font-medium text-gray-700 mb-2">
              Nombre del Cliente <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="customer_name"
              required
              value={formData.customer_name}
              onChange={(e) => handleChange('customer_name', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Juan Pérez"
            />
          </div>

          {/* Customer Email */}
          <div>
            <label htmlFor="customer_email" className="block text-sm font-medium text-gray-700 mb-2">
              Email del Cliente
            </label>
            <input
              type="email"
              id="customer_email"
              value={formData.customer_email}
              onChange={(e) => handleChange('customer_email', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="juan@example.com"
            />
          </div>

          {/* Customer Phone */}
          <div>
            <label htmlFor="customer_phone" className="block text-sm font-medium text-gray-700 mb-2">
              Teléfono del Cliente
            </label>
            <input
              type="tel"
              id="customer_phone"
              value={formData.customer_phone}
              onChange={(e) => handleChange('customer_phone', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="+1 234 567 890"
            />
          </div>

          {/* Total Amount */}
          <div>
            <label htmlFor="total_amount" className="block text-sm font-medium text-gray-700 mb-2">
              Monto Total <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">$</span>
              <input
                type="number"
                id="total_amount"
                required
                min="0"
                step="0.01"
                value={formData.total_amount}
                onChange={(e) => handleChange('total_amount', parseFloat(e.target.value) || 0)}
                className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="0.00"
              />
            </div>
          </div>

          {/* Delivery Date */}
          <div>
            <label htmlFor="delivery_date" className="block text-sm font-medium text-gray-700 mb-2">
              Fecha de Entrega
            </label>
            <input
              type="date"
              id="delivery_date"
              value={formData.delivery_date}
              onChange={(e) => handleChange('delivery_date', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Descripción
          </label>
          <textarea
            id="description"
            rows={4}
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            placeholder="Detalles adicionales sobre la orden..."
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            disabled={createOrder.isPending}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={createOrder.isPending}
            className="px-6 py-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg flex items-center gap-2"
          >
            {createOrder.isPending ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creando...
              </>
            ) : (
              'Crear Orden'
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
}
