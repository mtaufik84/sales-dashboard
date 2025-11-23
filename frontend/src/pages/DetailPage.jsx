// file generated
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getPenjualanById, formatCurrency, formatNumber, formatDate } from '../services/api'

export default function DetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchDetail()
  }, [id])

  const fetchDetail = async () => {
    try {
      setLoading(true)
      setError(null)
      const result = await getPenjualanById(id)
      setData(result)
    } catch (err) {
      setError('Failed to load transaction details')
      console.error('Error fetching detail:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p className="text-gray-600">Loading transaction details...</p>
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg animate-fade-in">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Error Loading Data</h3>
                <p className="text-sm text-red-700 mt-1">{error || 'Transaction not found'}</p>
                <button
                  onClick={() => navigate('/data')}
                  className="mt-3 text-sm font-medium text-red-700 hover:text-red-600"
                >
                  ← Back to Data Table
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const netRevenue = data.sales - data.discount
  const profitMargin = ((data.profit / data.sales) * 100).toFixed(2)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6 animate-fade-in">
          <button
            onClick={() => navigate('/data')}
            className="inline-flex items-center text-gray-600 hover:text-blue-600 transition-colors group"
          >
            <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="font-medium">Back to Data Table</span>
          </button>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-in">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 px-8 py-10">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-3">
                  <span className="px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm font-medium text-white">
                    Transaction ID: {data.id}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${data.profit >= 0 ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                    {data.profit >= 0 ? 'Profitable' : 'Loss'}
                  </span>
                </div>
                <h1 className="text-4xl font-bold text-white mb-2">Transaction Details</h1>
                <p className="text-blue-100 text-lg">{formatDate(data.order_date)}</p>
              </div>
              <div className="hidden md:block">
                <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                  <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* Product Information */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <div className="bg-blue-100 p-2 rounded-lg mr-3">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                Product Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200 hover:shadow-md transition-shadow">
                  <p className="text-sm text-gray-600 font-medium mb-2">SKU Code</p>
                  <p className="text-2xl font-bold text-gray-900 font-mono">{data.sku}</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border border-purple-200 hover:shadow-md transition-shadow">
                  <p className="text-sm text-gray-600 font-medium mb-2">Product Name</p>
                  <p className="text-2xl font-bold text-gray-900">{data.name}</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border border-green-200 hover:shadow-md transition-shadow">
                  <p className="text-sm text-gray-600 font-medium mb-2">Category</p>
                  <div className="flex items-center">
                    <span className="px-4 py-2 bg-green-500 text-white rounded-lg font-semibold text-lg">
                      {data.category}
                    </span>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-yellow-50 p-6 rounded-xl border border-orange-200 hover:shadow-md transition-shadow">
                  <p className="text-sm text-gray-600 font-medium mb-2">Marketplace</p>
                  <div className="flex items-center">
                    <span className="px-4 py-2 bg-orange-500 text-white rounded-lg font-semibold text-lg">
                      {data.marketplace}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Information */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <div className="bg-green-100 p-2 rounded-lg mr-3">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                Order Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-blue-400 transition-colors">
                  <p className="text-sm text-gray-600 font-medium mb-2">Customer</p>
                  <p className="text-lg font-bold text-gray-900">{data.customer}</p>
                </div>
                <div className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-blue-400 transition-colors">
                  <p className="text-sm text-gray-600 font-medium mb-2">Order Date</p>
                  <p className="text-lg font-bold text-gray-900">{formatDate(data.order_date)}</p>
                </div>
                <div className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-blue-400 transition-colors">
                  <p className="text-sm text-gray-600 font-medium mb-2">Year / Month</p>
                  <p className="text-lg font-bold text-gray-900">{data.year} / {data.month}</p>
                </div>
                <div className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-blue-400 transition-colors">
                  <p className="text-sm text-gray-600 font-medium mb-2">Week Number</p>
                  <p className="text-lg font-bold text-gray-900">Week {data.week}</p>
                </div>
              </div>
            </div>

            {/* Financial Information */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <div className="bg-yellow-100 p-2 rounded-lg mr-3">
                  <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                Financial Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-8 rounded-2xl text-white shadow-xl hover:shadow-2xl transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-blue-100 font-medium">Sales Amount</p>
                    <svg className="w-8 h-8 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-4xl font-bold">{formatCurrency(data.sales)}</p>
                </div>
                <div className="bg-white p-8 rounded-2xl border-2 border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-gray-600 font-medium">Quantity Sold</p>
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <p className="text-4xl font-bold text-gray-900">{formatNumber(data.quantity)} <span className="text-xl text-gray-500">items</span></p>
                </div>
                <div className="bg-gradient-to-br from-orange-500 to-red-500 p-8 rounded-2xl text-white shadow-xl hover:shadow-2xl transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-orange-100 font-medium">Discount Applied</p>
                    <svg className="w-8 h-8 text-orange-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                  </div>
                  <p className="text-4xl font-bold">{formatCurrency(data.discount)}</p>
                </div>
                <div className={`p-8 rounded-2xl text-white shadow-xl hover:shadow-2xl transition-shadow ${data.profit >= 0 ? 'bg-gradient-to-br from-green-500 to-emerald-600' : 'bg-gradient-to-br from-red-500 to-rose-600'}`}>
                  <div className="flex items-center justify-between mb-4">
                    <p className={`font-medium ${data.profit >= 0 ? 'text-green-100' : 'text-red-100'}`}>Net Profit</p>
                    <svg className={`w-8 h-8 ${data.profit >= 0 ? 'text-green-200' : 'text-red-200'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <p className="text-4xl font-bold">{formatCurrency(data.profit)}</p>
                </div>
              </div>
            </div>

            {/* Summary Section */}
            <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-8 rounded-2xl shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <svg className="w-7 h-7 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Transaction Summary
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white bg-opacity-20 backdrop-blur-sm p-6 rounded-xl">
                  <p className="text-white text-opacity-90 text-sm font-medium mb-2">Net Revenue</p>
                  <p className="text-3xl font-bold text-white">{formatCurrency(netRevenue)}</p>
                  <p className="text-white text-opacity-75 text-xs mt-2">After discount</p>
                </div>
                <div className="bg-white bg-opacity-20 backdrop-blur-sm p-6 rounded-xl">
                  <p className="text-white text-opacity-90 text-sm font-medium mb-2">Profit Margin</p>
                  <p className="text-3xl font-bold text-white">{profitMargin}%</p>
                  <p className="text-white text-opacity-75 text-xs mt-2">Of total sales</p>
                </div>
                <div className="bg-white bg-opacity-20 backdrop-blur-sm p-6 rounded-xl">
                  <p className="text-white text-opacity-90 text-sm font-medium mb-2">Avg Price Per Item</p>
                  <p className="text-3xl font-bold text-white">{formatCurrency(data.sales / data.quantity)}</p>
                  <p className="text-white text-opacity-75 text-xs mt-2">Unit price</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/data')}
                className="flex items-center justify-center px-6 py-3 border border-gray-300 rounded-lg shadow-sm text-base font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Table
              </button>
              <button
                className="flex items-center justify-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Print Details
              </button>
              <button
                className="flex items-center justify-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Export PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}