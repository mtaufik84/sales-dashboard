// file generated
// backend/src/dataLoader.js
import fs from 'fs';
import { parse } from 'csv-parse';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// In-memory storage
let salesData = [];

// Load CSV data
export async function loadData() {
  return new Promise((resolve, reject) => {
    const results = [];
    const csvPath = path.join(__dirname, '../data/DATA_FINAL_PENJUALAN.csv');

    if (!fs.existsSync(csvPath)) {
      reject(new Error(`CSV file not found at ${csvPath}`));
      return;
    }

    fs.createReadStream(csvPath)
      .pipe(parse({
        columns: true,
        skip_empty_lines: true,
        trim: true,
      }))
      .on('data', (row) => {
        // Only keep the required columns
        const cleanedRow = {
          sku: row.sku || '',
          name: row.name || '',
          category: row.category || '',
          customer: row.customer || '',
          order_date: row.order_date || '',
          year: row.year || '',
          month: row.month || '',
          week: row.week || '',
          sales: parseFloat(row.sales) || 0,
          quantity: parseInt(row.quantity) || 0,
          discount: parseFloat(row.discount) || 0,
          profit: parseFloat(row.profit) || 0,
          marketplace: row.marketplace || '',
        };
        results.push(cleanedRow);
      })
      .on('end', () => {
        // Add ID to each row
        salesData = results.map((row, index) => ({
          id: index + 1,
          ...row,
        }));
        console.log(`✅ Loaded ${salesData.length} rows from CSV`);
        resolve(salesData);
      })
      .on('error', (error) => {
        console.error('❌ Error loading CSV:', error);
        reject(error);
      });
  });
}

// Get all data
export function getAllData() {
  return salesData;
}

// Get data by ID
export function getDataById(id) {
  return salesData.find(item => item.id === parseInt(id));
}

// Get filtered data
export function getFilteredData(filters) {
  let filtered = [...salesData];

  // Apply filters
  if (filters.year) {
    filtered = filtered.filter(item => item.year === filters.year);
  }

  if (filters.month) {
    filtered = filtered.filter(item => item.month === filters.month);
  }

  if (filters.sku) {
    filtered = filtered.filter(item => 
      item.sku.toLowerCase().includes(filters.sku.toLowerCase())
    );
  }

  if (filters.marketplace) {
    filtered = filtered.filter(item => 
      item.marketplace.toLowerCase() === filters.marketplace.toLowerCase()
    );
  }

  if (filters.category) {
    filtered = filtered.filter(item => 
      item.category.toLowerCase() === filters.category.toLowerCase()
    );
  }

  // Search across multiple fields
  if (filters.search) {
    const searchTerm = filters.search.toLowerCase();
    filtered = filtered.filter(item =>
      item.sku.toLowerCase().includes(searchTerm) ||
      item.name.toLowerCase().includes(searchTerm) ||
      item.marketplace.toLowerCase().includes(searchTerm)
    );
  }

  return filtered;
}

// Get statistics
export function getStatistics(data = salesData) {
  const totalSales = data.reduce((sum, item) => sum + item.sales, 0);
  const totalQuantity = data.reduce((sum, item) => sum + item.quantity, 0);
  const totalProfit = data.reduce((sum, item) => sum + item.profit, 0);
  const totalDiscount = data.reduce((sum, item) => sum + item.discount, 0);

  // Sales by month
  const salesByMonth = {};
  data.forEach(item => {
    const key = `${item.year}-${item.month}`;
    if (!salesByMonth[key]) {
      salesByMonth[key] = {
        year: item.year,
        month: item.month,
        sales: 0,
        quantity: 0,
        profit: 0,
      };
    }
    salesByMonth[key].sales += item.sales;
    salesByMonth[key].quantity += item.quantity;
    salesByMonth[key].profit += item.profit;
  });

  // Sales by marketplace
  const salesByMarketplace = {};
  data.forEach(item => {
    if (!salesByMarketplace[item.marketplace]) {
      salesByMarketplace[item.marketplace] = {
        marketplace: item.marketplace,
        sales: 0,
        quantity: 0,
        profit: 0,
      };
    }
    salesByMarketplace[item.marketplace].sales += item.sales;
    salesByMarketplace[item.marketplace].quantity += item.quantity;
    salesByMarketplace[item.marketplace].profit += item.profit;
  });

  // Sales by category
  const salesByCategory = {};
  data.forEach(item => {
    if (!salesByCategory[item.category]) {
      salesByCategory[item.category] = {
        category: item.category,
        sales: 0,
        quantity: 0,
        profit: 0,
      };
    }
    salesByCategory[item.category].sales += item.sales;
    salesByCategory[item.category].quantity += item.quantity;
    salesByCategory[item.category].profit += item.profit;
  });

  return {
    totalSales,
    totalQuantity,
    totalProfit,
    avgDiscount: data.length > 0 ? totalDiscount / data.length : 0,
    salesByMonth: Object.values(salesByMonth),
    salesByMarketplace: Object.values(salesByMarketplace).sort((a, b) => b.sales - a.sales),
    salesByCategory: Object.values(salesByCategory).sort((a, b) => b.sales - a.sales),
  };
}

// Get unique values for filters
export function getUniqueValues() {
  const years = [...new Set(salesData.map(item => item.year))].filter(Boolean).sort();
  const months = [...new Set(salesData.map(item => item.month))].filter(Boolean);
  const marketplaces = [...new Set(salesData.map(item => item.marketplace))].filter(Boolean).sort();
  const categories = [...new Set(salesData.map(item => item.category))].filter(Boolean).sort();

  return {
    years,
    months,
    marketplaces,
    categories,
  };
}