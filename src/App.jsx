import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  Package,
  Calculator,
  Settings,
  FileText,
  List,
  LogOut,
  TrendingUp,
  Calendar,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye
} from 'lucide-react';

// Common components
const Card = ({ children, className = '', ...props }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-gray-100 ${className}`} {...props}>
    {children}
  </div>
);

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) => {
  const baseClasses = 'font-medium rounded-lg transition-all duration-200 flex items-center gap-2';
  const variants = {
    primary: 'bg-blue-500 hover:bg-blue-600 text-white shadow-sm hover:shadow-md',
    secondary: 'bg-gray-100 hover:bg-gray-200 text-gray-700',
    success: 'bg-green-500 hover:bg-green-600 text-white',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
    ghost: 'hover:bg-gray-100 text-gray-600'
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg'
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const Input = ({ label, className = '', ...props }) => (
  <div className="space-y-1">
    {label && <label className="block text-sm font-medium text-gray-700">{label}</label>}
    <input
      className={`w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${className}`}
      {...props}
    />
  </div>
);

const StatCard = ({ title, value, change, icon: Icon, color = 'blue' }) => {
  const colors = {
    blue: 'text-blue-600 bg-blue-50',
    red: 'text-red-600 bg-red-50',
    green: 'text-green-600 bg-green-50',
    orange: 'text-orange-600 bg-orange-50'
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {change && (
            <div className="flex items-center mt-2">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-green-600 text-sm font-medium">{change}</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-lg ${colors[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </Card>
  );
};

// Sidebar Component
const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'overview', label: 'Tổng quan', icon: BarChart3 },
    { id: 'planning', label: 'Kế hoạch', icon: Calendar },
    { id: 'costs', label: 'Chi phí', icon: Calculator },
    { id: 'work', label: 'Công nợ', icon: Package },
    { id: 'reports', label: 'Báo cáo', icon: FileText },
    { id: 'categories', label: 'Danh mục', icon: List },
    { id: 'system', label: 'Hệ thống', icon: Settings }
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-100 min-h-screen">
      <div className="p-6 border-b border-gray-100">
        <h1 className="text-xl font-bold text-gray-900">Kalong</h1>
      </div>
      <nav className="mt-6">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-6 py-3 text-left transition-all ${activeTab === item.id
              ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
              : 'text-gray-600 hover:bg-gray-50'
              }`}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>
      <div className="absolute bottom-6 left-6">
        <Button variant="ghost" className="text-gray-500">
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </div>
  );
};

// Dashboard Overview
const DashboardOverview = () => {
  const [containers, setContainers] = useState([
    {
      id: 1,
      status: 'Chờ xuất',
      soCode: 'ABF124',
      soCont: 'P25641',
      ngayNhap: '15/07/2025',
      ngayXuat: '',
      ddXuat: 'Vạn Gia',
      soBill: 'ABHG456',
      chuHang: 'ZHANG',
      congTy: 'WD',
      ngayNhanBill: '15/07/2025'
    },
    {
      id: 2,
      status: 'Hoàn thành',
      soCode: 'AC4562',
      soCont: '',
      ngayNhap: '13/07/2025',
      ngayXuat: '15/07/2025',
      ddXuat: 'Vạn Gia',
      soBill: 'ADhj4526',
      chuHang: 'ZALANG',
      congTy: 'KL',
      ngayNhanBill: '13/07/2025'
    }
  ]);

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Tổng cont nhập"
          value="1.520"
          change="23%"
          icon={Package}
          color="blue"
        />
        <StatCard
          title="Tổng cont xuất"
          value="1.511"
          change="21%"
          icon={Package}
          color="red"
        />
        <StatCard
          title="Tổng doanh thu"
          value="2.51"
          change="25%"
          icon={TrendingUp}
          color="green"
        />
        <StatCard
          title="Tổng lợi nhuận"
          value="0.7"
          change="21%"
          icon={TrendingUp}
          color="orange"
        />
      </div>

      {/* Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Container Statistics</h3>
          <div className="h-64 flex items-end justify-between gap-2">
            {[5, 8, 14, 18, 16, 18, 15, 20, 19].map((height, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                <div className="flex gap-1">
                  <div
                    className="w-6 bg-blue-500 rounded-t"
                    style={{ height: `${height * 8}px` }}
                  />
                  <div
                    className="w-6 bg-orange-500 rounded-t"
                    style={{ height: `${(height + 2) * 8}px` }}
                  />
                </div>
                <span className="text-xs text-gray-500">Ngày {index + 1}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Cont nhập</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Cont xuất</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribution</h3>
          <div className="h-64 flex items-center justify-center">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="96" cy="96" r="80" fill="none" stroke="#e5e7eb" strokeWidth="16" />
                <circle cx="96" cy="96" r="80" fill="none" stroke="#3b82f6" strokeWidth="16"
                  strokeDasharray={`${2 * Math.PI * 80 * 0.4} ${2 * Math.PI * 80}`} />
                <circle cx="96" cy="96" r="80" fill="none" stroke="#06b6d4" strokeWidth="16"
                  strokeDasharray={`${2 * Math.PI * 80 * 0.35} ${2 * Math.PI * 80}`}
                  strokeDashoffset={`-${2 * Math.PI * 80 * 0.4}`} />
                <circle cx="96" cy="96" r="80" fill="none" stroke="#8b5cf6" strokeWidth="16"
                  strokeDasharray={`${2 * Math.PI * 80 * 0.25} ${2 * Math.PI * 80}`}
                  strokeDashoffset={`-${2 * Math.PI * 80 * 0.75}`} />
              </svg>
            </div>
          </div>
          <div className="space-y-2 mt-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-600">CP Vận chuyển</span>
              </div>
              <span className="text-sm font-medium">38.1%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>
                <span className="text-sm text-gray-600">CP Hải quan</span>
              </div>
              <span className="text-sm font-medium">15.4%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Phí khác</span>
              </div>
              <span className="text-sm font-medium">11.2%</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Container Table */}
      <Card className="overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Container List</h3>
            <div className="flex gap-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input className="pl-10 w-64" placeholder="Tìm kiếm container..." />
              </div>
              <Button variant="secondary">
                <Filter className="w-4 h-4" />
                Lọc
              </Button>
              <Button variant="primary">
                <Plus className="w-4 h-4" />
                Thêm mới
              </Button>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">No.</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trạng thái</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Số code</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Số cont</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ngày nhập</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ngày xuất</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ĐD Xuất</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Số bill</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Chủ hàng</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Công ty</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {containers.map((container, index) => (
                <tr key={container.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{index + 1}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${container.status === 'Hoàn thành'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                      }`}>
                      {container.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{container.soCode}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{container.soCont}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{container.ngayNhap}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{container.ngayXuat}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{container.ddXuat}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{container.soBill}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{container.chuHang}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{container.congTy}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

// Reports Section Component
const ReportsSection = () => {
  const [reportData] = useState([
    {
      stt: 1,
      soCont: 'ABC12435',
      soContDoi: 'ADPJ1255',
      ngayNhap: '15/07/2025',
      soKien: '1236478',
      ctyKaLong: 'CTY KA LONG',
      tbdHp: 'TBD HP',
      cang: 'VG',
      gwNhap: 5000,
      gwXuat: 5000,
      soMon: 500,
      ngayXuat: '15/07/2025',
      gw: 5000,
      soKienXuat: 500,
      ngayDen: '17/07/2025',
      soTk: '536524815',
      loaiHang: 'Hoàn thành',
      trangThai: 'Hoàn thành'
    },
    {
      stt: 2,
      soCont: 'MP21445',
      soContDoi: 'AOP31569',
      ngayNhap: '15/07/2025',
      soKien: '1562455',
      ctyKaLong: 'CTY KA LONG',
      tbdHp: 'TBD HP',
      cang: '',
      gwNhap: 8000,
      gwXuat: 8000,
      soMon: 800,
      ngayXuat: '',
      gw: '',
      soKienXuat: '',
      ngayDen: '',
      soTk: '',
      loaiHang: 'Hoàn thành',
      trangThai: 'Chờ xuất'
    }
  ]);

  const [detailedData] = useState([
    {
      stt: 1,
      soCont: 'ABC12435',
      soContDoi: 'ADPJ1255',
      soKienNhap: 'A TUNG',
      gwNhap: '290G-5652',
      soMon: 'VG',
      tuyenDuong: 'NH',
      gwXuat: 5000,
      gwMonXuat: 5000,
      soTk: 5000,
      soKienXuat: 500,
      soMon2: 500,
      loaiCont: 40,
      soTkXuat: '1E+10',
      chuHang: 'CTY KA LONG',
      cang: 'TBD',
      ctyVc: 'HP',
      soSeal: '-HK',
      soKienCon: 'KTLA5-SG',
      soKienNhap2: 'VG',
      ngayNhap: '53652',
      ngayXuat: '15/07/2025',
      ngayDen: '17/07/2025',
      ngayNhapThang: '14/07/2025',
      ngayGiaThang: '18/07'
    }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-blue-500">Báo cáo thống kê</h2>
      </div>

      {/* First Report Table */}
      <Card className="overflow-hidden">
        <div className="p-4 bg-blue-500 text-white">
          <h3 className="font-semibold">BÁO CÁO TỔNG QUAN THEO THÔNG TIN CONT</h3>
          <p className="text-sm opacity-90">Bộ lọc dữ liệu:</p>
        </div>

        {/* Filters */}
        <div className="p-4 bg-gray-50 border-b">
          <div className="grid grid-cols-6 gap-3">
            <Input placeholder="Số Cont gốc" className="text-sm" />
            <Input placeholder="Số cont đổi" className="text-sm" />
            <Input placeholder="Cảng nhập" className="text-sm" />
            <Input placeholder="Cảng xuất" className="text-sm" />
            <Input placeholder="Ngày nhập" type="date" className="text-sm" />
            <Input placeholder="Ngày xuất" type="date" className="text-sm" />
          </div>
          <div className="grid grid-cols-6 gap-3 mt-3">
            <Input placeholder="Trạng thái nhập" className="text-sm" />
            <Input placeholder="Trạng thái xuất" className="text-sm" />
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-blue-100">
              <tr>
                <th className="px-2 py-2 text-center border border-gray-300">STT</th>
                <th className="px-2 py-2 text-center border border-gray-300">Số cont gốc</th>
                <th className="px-2 py-2 text-center border border-gray-300">Số VPS</th>
                <th className="px-2 py-2 text-center border border-gray-300">Số kíp</th>
                <th className="px-2 py-2 text-center border border-gray-300">Ngày nhập</th>
                <th className="px-2 py-2 text-center border border-gray-300">Só TC nhập</th>
                <th className="px-2 py-2 text-center border border-gray-300">Chủ hàng</th>
                <th className="px-2 py-2 text-center border border-gray-300">Cảng</th>
                <th className="px-2 py-2 text-center border border-gray-300">Cảng</th>
                <th className="px-2 py-2 text-center border border-gray-300">GW bịll</th>
                <th className="px-2 py-2 text-center border border-gray-300">GW nhập</th>
                <th className="px-2 py-2 text-center border border-gray-300">Số Món</th>
                <th className="px-2 py-2 text-center border border-gray-300">Số Món nhập</th>
                <th className="px-2 py-2 text-center border border-gray-300">Ngày nhập</th>
                <th className="px-2 py-2 text-center border border-gray-300">GW</th>
                <th className="px-2 py-2 text-center border border-gray-300">Số Kiện</th>
                <th className="px-2 py-2 text-center border border-gray-300">Ngày xuất</th>
                <th className="px-2 py-2 text-center border border-gray-300">Số TK xuất</th>
                <th className="px-2 py-2 text-center border border-gray-300">Loại hàng</th>
                <th className="px-2 py-2 text-center border border-gray-300">Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map((row, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-2 py-1 text-center border border-gray-300">{row.stt}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.soCont}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.soContDoi}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.ngayNhap}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.soKien}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.ctyKaLong}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.tbdHp}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.cang}</td>
                  <td className="px-2 py-1 text-center border border-gray-300">{row.gwNhap}</td>
                  <td className="px-2 py-1 text-center border border-gray-300">{row.gwXuat}</td>
                  <td className="px-2 py-1 text-center border border-gray-300">{row.soMon}</td>
                  <td className="px-2 py-1 text-center border border-gray-300">{row.soMon}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.ngayXuat}</td>
                  <td className="px-2 py-1 text-center border border-gray-300">{row.gw}</td>
                  <td className="px-2 py-1 text-center border border-gray-300">{row.soKienXuat}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.ngayDen}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.soTk}</td>
                  <td className="px-2 py-1 border border-gray-300">
                    <span className={`px-2 py-1 text-xs rounded-full ${row.loaiHang === 'Hoàn thành' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                      {row.loaiHang}
                    </span>
                  </td>
                  <td className="px-2 py-1 border border-gray-300">
                    <span className={`px-2 py-1 text-xs rounded-full ${row.trangThai === 'Hoàn thành' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                      {row.trangThai}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Second Detailed Report Table */}
      <Card className="overflow-hidden">
        <div className="p-4 bg-blue-500 text-white">
          <h3 className="font-semibold">BÁO CÁO CHI TIẾT THEO THÔNG TIN HÀNG HÓA THEO ĐƠN VỊ VẬN CHUYỂN</h3>
          <p className="text-sm opacity-90">Bộ lọc dữ liệu:</p>
        </div>

        {/* Filters for second table */}
        <div className="p-4 bg-gray-50 border-b">
          <div className="grid grid-cols-6 gap-3">
            <Input placeholder="Số cont gốc" className="text-sm" />
            <Input placeholder="Số cont đổi" className="text-sm" />
            <Input placeholder="Cảng nhập" className="text-sm" />
            <Input placeholder="Cảng xuất" className="text-sm" />
            <Input placeholder="Ngày nhập" type="date" className="text-sm" />
            <Input placeholder="Ngày xuất" type="date" className="text-sm" />
          </div>
          <div className="grid grid-cols-4 gap-3 mt-3">
            <Input placeholder="Trạng thái nhập" className="text-sm" />
            <Input placeholder="Trạng thái xuất" className="text-sm" />
            <div></div>
            <div></div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-blue-100">
              <tr>
                <th className="px-2 py-2 text-center border border-gray-300">STT</th>
                <th className="px-2 py-2 text-center border border-gray-300">Số cont gốc</th>
                <th className="px-2 py-2 text-center border border-gray-300">Số kíp</th>
                <th className="px-2 py-2 text-center border border-gray-300">GW VPS</th>
                <th className="px-2 py-2 text-center border border-gray-300">Số Món</th>
                <th className="px-2 py-2 text-center border border-gray-300">Tuyến đường</th>
                <th className="px-2 py-2 text-center border border-gray-300">GW nhập</th>
                <th className="px-2 py-2 text-center border border-gray-300">GW Món xuất</th>
                <th className="px-2 py-2 text-center border border-gray-300">Số TC Món</th>
                <th className="px-2 py-2 text-center border border-gray-300">Số Món nhập</th>
                <th className="px-2 py-2 text-center border border-gray-300">Số Món thực</th>
                <th className="px-2 py-2 text-center border border-gray-300">Loại cont</th>
                <th className="px-2 py-2 text-center border border-gray-300">Só TC xuất</th>
                <th className="px-2 py-2 text-center border border-gray-300">Chủ hàng</th>
                <th className="px-2 py-2 text-center border border-gray-300">Cảng</th>
                <th className="px-2 py-2 text-center border border-gray-300">Cty VC</th>
                <th className="px-2 py-2 text-center border border-gray-300">Số Seal</th>
                <th className="px-2 py-2 text-center border border-gray-300">Số Kiện con</th>
                <th className="px-2 py-2 text-center border border-gray-300">Ngày Khai xuất</th>
                <th className="px-2 py-2 text-center border border-gray-300">Ngày xuất</th>
                <th className="px-2 py-2 text-center border border-gray-300">Ngày nhập thăng</th>
                <th className="px-2 py-2 text-center border border-gray-300">Ngày gia thăng</th>
              </tr>
            </thead>
            <tbody>
              {detailedData.map((row, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-2 py-1 text-center border border-gray-300">{row.stt}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.soCont}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.soContDoi}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.soKienNhap}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.gwNhap}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.soMon}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.tuyenDuong}</td>
                  <td className="px-2 py-1 text-center border border-gray-300">{row.gwXuat}</td>
                  <td className="px-2 py-1 text-center border border-gray-300">{row.gwMonXuat}</td>
                  <td className="px-2 py-1 text-center border border-gray-300">{row.soTk}</td>
                  <td className="px-2 py-1 text-center border border-gray-300">{row.soKienXuat}</td>
                  <td className="px-2 py-1 text-center border border-gray-300">{row.soMon2}</td>
                  <td className="px-2 py-1 text-center border border-gray-300">{row.loaiCont}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.soTkXuat}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.chuHang}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.cang}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.ctyVc}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.soSeal}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.soKienCon}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.soKienNhap2}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.ngayNhap}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.ngayXuat}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.ngayDen}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.ngayNhapThang}</td>
                  <td className="px-2 py-1 border border-gray-300">{row.ngayGiaThang}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        <Button variant="secondary">
          In
        </Button>
        <Button variant="primary">
          Thoát
        </Button>
      </div>
    </div>
  );
};
const ContainerInfo = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    soBill: '',
    xuatXu: '',
    gwBill: '',
    soToKhaiNhap: '',
    soCont: '',
    soSeal: '',
    soKienBill: '',
    ngayToKhai: '',
    hangVc: '',
    chuHang: '',
    cangDen: '',
    // Tab 2 fields
    ngayHaCang: '',
    gwHaCang: '',
    cangHa: '',
    ngayCamDien: '',
    soKienThucTe: '',
    ngayDoiCont: '',
    soContDoi: '',
    // Cost information
    loaiPhi: '',
    noiDungChiTiet: '',
    chiPhi: '',
    hinhThuc: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const StepIndicator = ({ current, total }) => (
    <div className="flex items-center justify-center mb-8">
      {Array.from({ length: total }, (_, i) => (
        <React.Fragment key={i}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${i + 1 <= current
            ? 'bg-blue-500 text-white'
            : 'bg-gray-200 text-gray-600'
            }`}>
            {i + 1}
          </div>
          {i < total - 1 && (
            <div className={`w-16 h-0.5 mx-2 ${i + 1 < current ? 'bg-blue-500' : 'bg-gray-200'
              }`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto">
      <Card className="p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Thông tin Container</h2>
          <p className="text-gray-600">Nhập thông tin chi tiết về container</p>
        </div>

        <StepIndicator current={step} total={4} />

        {step === 1 && (
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Tab 1 - Thông tin chung</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Input
                  label="Số bill"
                  value={formData.soBill}
                  onChange={(e) => handleInputChange('soBill', e.target.value)}
                />
                <Input
                  label="Xuất xứ"
                  value={formData.xuatXu}
                  onChange={(e) => handleInputChange('xuatXu', e.target.value)}
                />
                <Input
                  label="GW bill"
                  value={formData.gwBill}
                  onChange={(e) => handleInputChange('gwBill', e.target.value)}
                />
                <Input
                  label="Số tờ khai nhập"
                  value={formData.soToKhaiNhap}
                  onChange={(e) => handleInputChange('soToKhaiNhap', e.target.value)}
                />
                <Input
                  label="Số cont"
                  value={formData.soCont}
                  onChange={(e) => handleInputChange('soCont', e.target.value)}
                />
                <Input
                  label="Số Seal"
                  value={formData.soSeal}
                  onChange={(e) => handleInputChange('soSeal', e.target.value)}
                />
                <Input
                  label="Số kiện bill"
                  value={formData.soKienBill}
                  onChange={(e) => handleInputChange('soKienBill', e.target.value)}
                />
                <Input
                  label="Ngày tờ khai"
                  type="date"
                  value={formData.ngayToKhai}
                  onChange={(e) => handleInputChange('ngayToKhai', e.target.value)}
                />
                <Input
                  label="Hàng VC"
                  value={formData.hangVc}
                  onChange={(e) => handleInputChange('hangVc', e.target.value)}
                />
                <Input
                  label="Chủ hàng"
                  value={formData.chuHang}
                  onChange={(e) => handleInputChange('chuHang', e.target.value)}
                />
                <Input
                  label="Cảng đến"
                  value={formData.cangDen}
                  onChange={(e) => handleInputChange('cangDen', e.target.value)}
                />
              </div>
            </div>

            <Card className="p-6 bg-gray-50">
              <h4 className="font-semibold text-gray-900 mb-4">Thông tin hàng hóa theo bill</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2">STT</th>
                      <th className="text-left py-2">Thông tin hàng</th>
                      <th className="text-left py-2">Số kiện theo bill</th>
                      <th className="text-left py-2">ĐVT Kiện</th>
                      <th className="text-left py-2">Trọng lượng bill</th>
                      <th className="text-left py-2">ĐVT Trọng lượng</th>
                      <th className="text-left py-2">Loại hàng</th>
                      <th className="text-left py-2">Loại cont</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="py-2">1</td>
                      <td className="py-2">Sườn bò Ảnh</td>
                      <td className="py-2">500</td>
                      <td className="py-2">CARTON</td>
                      <td className="py-2">5000</td>
                      <td className="py-2">KGM</td>
                      <td className="py-2">Đông lạnh</td>
                      <td className="py-2">40F</td>
                    </tr>
                    <tr>
                      <td className="py-2">2</td>
                      <td className="py-2">Sườn bò Ảnh</td>
                      <td className="py-2">250</td>
                      <td className="py-2">CARTON</td>
                      <td className="py-2">2500</td>
                      <td className="py-2">KGM</td>
                      <td className="py-2">Đông lạnh</td>
                      <td className="py-2">20F</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Tab 2 - Thông tin nhập cont</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <Input
                  label="Ngày hạ cảng"
                  type="date"
                  value={formData.ngayHaCang}
                  onChange={(e) => handleInputChange('ngayHaCang', e.target.value)}
                />
                <Input
                  label="GW hạ cảng"
                  value={formData.gwHaCang}
                  onChange={(e) => handleInputChange('gwHaCang', e.target.value)}
                />
                <Input
                  label="Cảng hạ"
                  value={formData.cangHa}
                  onChange={(e) => handleInputChange('cangHa', e.target.value)}
                />
                <Input
                  label="Ngày cắm điện"
                  type="date"
                  value={formData.ngayCamDien}
                  onChange={(e) => handleInputChange('ngayCamDien', e.target.value)}
                />
                <Input
                  label="Số kiện thực tế"
                  value={formData.soKienThucTe}
                  onChange={(e) => handleInputChange('soKienThucTe', e.target.value)}
                />
                <Input
                  label="Ngày đổi cont"
                  type="date"
                  value={formData.ngayDoiCont}
                  onChange={(e) => handleInputChange('ngayDoiCont', e.target.value)}
                />
                <Input
                  label="Số cont đổi"
                  value={formData.soContDoi}
                  onChange={(e) => handleInputChange('soContDoi', e.target.value)}
                />
              </div>
            </div>

            <Card className="p-6 bg-gray-50">
              <h4 className="font-semibold text-gray-900 mb-4">Thông tin hàng nhập thực tế</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2">STT</th>
                      <th className="text-left py-2">Thông tin</th>
                      <th className="text-left py-2">Số kiện thực tế</th>
                      <th className="text-left py-2">ĐVT Kiện</th>
                      <th className="text-left py-2">Trọng lượng thực tế</th>
                      <th className="text-left py-2">Trọng lượng</th>
                      <th className="text-left py-2">Loại hàng</th>
                      <th className="text-left py-2">Loại cont</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-2">
                        <Input className="w-16" />
                      </td>
                      <td className="py-2">
                        <Input className="w-32" />
                      </td>
                      <td className="py-2">
                        <Input className="w-24" />
                      </td>
                      <td className="py-2">
                        <Input className="w-20" />
                      </td>
                      <td className="py-2">
                        <Input className="w-24" />
                      </td>
                      <td className="py-2">
                        <Input className="w-20" />
                      </td>
                      <td className="py-2">
                        <Input className="w-24" />
                      </td>
                      <td className="py-2">
                        <Input className="w-20" />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Thông tin chi phí cont nhập</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Input
                  label="Loại phí"
                  value={formData.loaiPhi}
                  onChange={(e) => handleInputChange('loaiPhi', e.target.value)}
                />
                <Input
                  label="Nội dung chi tiết"
                  value={formData.noiDungChiTiet}
                  onChange={(e) => handleInputChange('noiDungChiTiet', e.target.value)}
                />
                <Input
                  label="Chi phí"
                  type="number"
                  value={formData.chiPhi}
                  onChange={(e) => handleInputChange('chiPhi', e.target.value)}
                />
                <Input
                  label="Hình thức"
                  value={formData.hinhThuc}
                  onChange={(e) => handleInputChange('hinhThuc', e.target.value)}
                />
              </div>
            </div>

            <Card className="p-6 bg-gray-50">
              <h4 className="font-semibold text-gray-900 mb-4">Chi tiết chi phí</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2">STT</th>
                      <th className="text-left py-2">Loại phí</th>
                      <th className="text-left py-2">Nội dung chi tiết</th>
                      <th className="text-left py-2">Chi phí</th>
                      <th className="text-left py-2">Hình thức</th>
                      <th className="text-left py-2">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-2">
                        <Input className="w-16" />
                      </td>
                      <td className="py-2">
                        <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option value="">Chọn loại phí</option>
                          <option value="van-chuyen">Vận chuyển</option>
                          <option value="hai-quan">Hải quan</option>
                          <option value="boc-do">Bốc dỡ</option>
                          <option value="luu-kho">Lưu kho</option>
                        </select>
                      </td>
                      <td className="py-2">
                        <Input className="w-40" placeholder="Nhập nội dung..." />
                      </td>
                      <td className="py-2">
                        <Input type="number" className="w-32" placeholder="0" />
                      </td>
                      <td className="py-2">
                        <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option value="">Chọn hình thức</option>
                          <option value="tien-mat">Tiền mặt</option>
                          <option value="chuyen-khoan">Chuyển khoản</option>
                          <option value="the">Thẻ</option>
                        </select>
                      </td>
                      <td className="py-2">
                        <Button variant="danger" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-4">
                <Button variant="secondary">
                  <Plus className="w-4 h-4" />
                  Thêm chi phí
                </Button>
              </div>
            </Card>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Xác nhận thông tin</h3>
              <Card className="p-6 bg-green-50 border-green-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-green-900">Thông tin đã được xác nhận</h4>
                </div>
                <p className="text-green-700">
                  Tất cả thông tin container đã được nhập đầy đủ và chính xác.
                  Bạn có thể xem lại hoặc lưu thông tin.
                </p>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-4">
                  <h5 className="font-semibold text-gray-900 mb-3">Thông tin cơ bản</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Số bill:</span>
                      <span className="font-medium">{formData.soBill || 'Chưa nhập'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Số container:</span>
                      <span className="font-medium">{formData.soCont || 'Chưa nhập'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Chủ hàng:</span>
                      <span className="font-medium">{formData.chuHang || 'Chưa nhập'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cảng đến:</span>
                      <span className="font-medium">{formData.cangDen || 'Chưa nhập'}</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <h5 className="font-semibold text-gray-900 mb-3">Thông tin nhập khẩu</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Ngày hạ cảng:</span>
                      <span className="font-medium">{formData.ngayHaCang || 'Chưa nhập'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">GW hạ cảng:</span>
                      <span className="font-medium">{formData.gwHaCang || 'Chưa nhập'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Số kiện thực tế:</span>
                      <span className="font-medium">{formData.soKienThucTe || 'Chưa nhập'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Ngày cắm điện:</span>
                      <span className="font-medium">{formData.ngayCamDien || 'Chưa nhập'}</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
          <div>
            {step > 1 && (
              <Button variant="secondary" onClick={() => setStep(step - 1)}>
                Quay lại
              </Button>
            )}
          </div>
          <div className="flex gap-3">
            {step < 4 ? (
              <>
                <Button variant="secondary">Lưu nháp</Button>
                <Button variant="primary" onClick={() => setStep(step + 1)}>
                  Tiếp tục
                </Button>
              </>
            ) : (
              <>
                <Button variant="secondary">Xem lại</Button>
                <Button variant="success">
                  Hoàn thành
                </Button>
                <Button variant="primary">
                  Thoát
                </Button>
              </>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

// Main Application Component
const ContainerManagementApp = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <DashboardOverview />;
      case 'planning':
        return <ContainerInfo />;
      case 'costs':
        return (
          <div className="p-8 text-center">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Chi phí</h3>
            <p className="text-gray-600">Trang quản lý chi phí đang được phát triển</p>
          </div>
        );
      case 'work':
        return (
          <div className="p-8 text-center">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Công nợ</h3>
            <p className="text-gray-600">Trang quản lý công nợ đang được phát triển</p>
          </div>
        );
      case 'reports':
        return <ReportsSection />;
      case 'categories':
        return (
          <div className="p-8 text-center">
            <List className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Danh mục</h3>
            <p className="text-gray-600">Trang danh mục đang được phát triển</p>
          </div>
        );
      case 'system':
        return (
          <div className="p-8 text-center">
            <Settings className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Hệ thống</h3>
            <p className="text-gray-600">Trang cài đặt hệ thống đang được phát triển</p>
          </div>
        );
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default ContainerManagementApp;