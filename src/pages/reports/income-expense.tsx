import React, { useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Input,
  Select,
  SelectItem,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  Progress,
  Tabs,
  Tab,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Divider
} from "@heroui/react";
import { Icon } from "@iconify/react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

// Sample data for income vs expense
const incomeExpenseData = [
  { month: "Jan", income: 45000, expense: 32000, profit: 13000 },
  { month: "Feb", income: 52000, expense: 38000, profit: 14000 },
  { month: "Mar", income: 48000, expense: 35000, profit: 13000 },
  { month: "Apr", income: 55000, expense: 40000, profit: 15000 },
  { month: "May", income: 60000, expense: 42000, profit: 18000 },
  { month: "Jun", income: 58000, expense: 41000, profit: 17000 },
  { month: "Jul", income: 62000, expense: 43000, profit: 19000 },
  { month: "Aug", income: 65000, expense: 45000, profit: 20000 },
  { month: "Sep", income: 68000, expense: 47000, profit: 21000 },
  { month: "Oct", income: 70000, expense: 48000, profit: 22000 },
  { month: "Nov", income: 72000, expense: 50000, profit: 22000 },
  { month: "Dec", income: 75000, expense: 52000, profit: 23000 },
];

const categoryData = [
  { name: "Salary", income: 450000, expense: 0, color: "#0070F3" },
  { name: "Benefits", income: 0, expense: 85000, color: "#F31260" },
  { name: "Office Rent", income: 0, expense: 120000, color: "#F5A524" },
  { name: "Utilities", income: 0, expense: 45000, color: "#17C964" },
  { name: "Marketing", income: 0, expense: 35000, color: "#8B5CF6" },
  { name: "Equipment", income: 0, expense: 25000, color: "#FF6B6B" },
  { name: "Training", income: 0, expense: 30000, color: "#8884D8" },
  { name: "Other", income: 0, expense: 20000, color: "#10B981" },
];

const monthlyBreakdown = [
  { month: "January 2024", income: 45000, expense: 32000, profit: 13000, profitMargin: 28.9 },
  { month: "February 2024", income: 52000, expense: 38000, profit: 14000, profitMargin: 26.9 },
  { month: "March 2024", income: 48000, expense: 35000, profit: 13000, profitMargin: 27.1 },
  { month: "April 2024", income: 55000, expense: 40000, profit: 15000, profitMargin: 27.3 },
  { month: "May 2024", income: 60000, expense: 42000, profit: 18000, profitMargin: 30.0 },
  { month: "June 2024", income: 58000, expense: 41000, profit: 17000, profitMargin: 29.3 },
];

export default function IncomeExpenseReport() {
  const [selectedPeriod, setSelectedPeriod] = useState("2024");
  const [selectedView, setSelectedView] = useState("overview");
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState("pdf");

  // Calculate totals
  const totalIncome = incomeExpenseData.reduce((sum, item) => sum + item.income, 0);
  const totalExpense = incomeExpenseData.reduce((sum, item) => sum + item.expense, 0);
  const totalProfit = totalIncome - totalExpense;
  const profitMargin = ((totalProfit / totalIncome) * 100).toFixed(1);

  // Handle export
  const handleExport = () => {
    const data = {
      period: selectedPeriod,
      totalIncome,
      totalExpense,
      totalProfit,
      profitMargin,
      monthlyData: incomeExpenseData,
      categoryData
    };

    if (exportFormat === "pdf") {
      // PDF export logic would go here
      console.log("Exporting PDF:", data);
    } else if (exportFormat === "excel") {
      // Excel export logic would go here
      console.log("Exporting Excel:", data);
    }
    
    setIsExportModalOpen(false);
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Income vs Expense Report</h1>
          <p className="text-default-500 mt-2">Financial analysis and revenue tracking</p>
        </div>
        <div className="flex gap-2">
          <Select
            placeholder="Select Period"
            selectedKeys={[selectedPeriod]}
            onSelectionChange={(keys) => setSelectedPeriod(Array.from(keys)[0] as string)}
            className="w-40"
            variant="bordered"
          >
            <SelectItem key="2024">2024</SelectItem>
            <SelectItem key="2023">2023</SelectItem>
            <SelectItem key="2022">2022</SelectItem>
          </Select>
          <Button
            color="primary"
            startContent={<Icon icon="lucide:download" />}
            onPress={() => setIsExportModalOpen(true)}
          >
            Export Report
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-success">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-success/10">
              <Icon icon="lucide:trending-up" className="text-2xl text-success" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Total Income</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                ${totalIncome.toLocaleString()}
              </h3>
              <p className="text-success text-sm mt-1">+12.5% from last year</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-danger">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-danger/10">
              <Icon icon="lucide:trending-down" className="text-2xl text-danger" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Total Expenses</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                ${totalExpense.toLocaleString()}
              </h3>
              <p className="text-danger text-sm mt-1">+8.2% from last year</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-primary">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-primary/10">
              <Icon icon="lucide:dollar-sign" className="text-2xl text-primary" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Net Profit</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                ${totalProfit.toLocaleString()}
              </h3>
              <p className="text-primary text-sm mt-1">+15.3% from last year</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-warning">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-warning/10">
              <Icon icon="lucide:percent" className="text-2xl text-warning" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Profit Margin</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                {profitMargin}%
              </h3>
              <p className="text-warning text-sm mt-1">+2.1% from last year</p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Income vs Expense Trend */}
        <Card>
          <CardHeader className="pb-2 pt-6 px-6">
            <div>
              <h4 className="font-bold text-large text-foreground">Income vs Expense Trend</h4>
              <p className="text-xs text-default-500 mt-1">Monthly comparison over time</p>
            </div>
          </CardHeader>
          <CardBody className="py-4 px-6">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={incomeExpenseData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name) => [`$${value.toLocaleString()}`, name === 'income' ? 'Income' : 'Expense']}
                    labelFormatter={(label) => `Month: ${label}`}
                  />
                  <Area
                    type="monotone"
                    dataKey="income"
                    stackId="1"
                    stroke="#0070F3"
                    fill="#0070F3"
                    fillOpacity={0.6}
                  />
                  <Area
                    type="monotone"
                    dataKey="expense"
                    stackId="2"
                    stroke="#F31260"
                    fill="#F31260"
                    fillOpacity={0.6}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>

        {/* Expense Categories */}
        <Card>
          <CardHeader className="pb-2 pt-6 px-6">
            <div>
              <h4 className="font-bold text-large text-foreground">Expense Categories</h4>
              <p className="text-xs text-default-500 mt-1">Breakdown by category</p>
            </div>
          </CardHeader>
          <CardBody className="py-4 px-6">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData.filter(item => item.expense > 0)}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="expense"
                  >
                    {categoryData.filter(item => item.expense > 0).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Amount']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Monthly Breakdown Table */}
      <Card>
        <CardHeader className="pb-2 pt-6 px-6">
          <div>
            <h4 className="font-bold text-large text-foreground">Monthly Breakdown</h4>
            <p className="text-xs text-default-500 mt-1">Detailed monthly financial data</p>
          </div>
        </CardHeader>
        <CardBody className="px-6 py-4">
          <Table aria-label="Monthly breakdown table">
            <TableHeader>
              <TableColumn>MONTH</TableColumn>
              <TableColumn>INCOME</TableColumn>
              <TableColumn>EXPENSE</TableColumn>
              <TableColumn>PROFIT</TableColumn>
              <TableColumn>PROFIT MARGIN</TableColumn>
              <TableColumn>STATUS</TableColumn>
            </TableHeader>
            <TableBody>
              {monthlyBreakdown.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">{item.month}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-success font-semibold">
                      ${item.income.toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-danger font-semibold">
                      ${item.expense.toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-primary font-semibold">
                      ${item.profit.toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress
                        value={item.profitMargin}
                        className="w-16"
                        color={item.profitMargin > 25 ? "success" : item.profitMargin > 20 ? "warning" : "danger"}
                      />
                      <span className="text-sm font-medium">{item.profitMargin}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Chip
                      size="sm"
                      color={item.profitMargin > 25 ? "success" : item.profitMargin > 20 ? "warning" : "danger"}
                      variant="flat"
                    >
                      {item.profitMargin > 25 ? "Excellent" : item.profitMargin > 20 ? "Good" : "Needs Improvement"}
                    </Chip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardBody>
      </Card>

      {/* Export Modal */}
      <Modal isOpen={isExportModalOpen} onOpenChange={setIsExportModalOpen} placement="center">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold">Export Report</h3>
                <p className="text-sm text-default-500">Choose export format and options</p>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-4">
                  <Select
                    label="Export Format"
                    placeholder="Select format"
                    selectedKeys={[exportFormat]}
                    onSelectionChange={(keys) => setExportFormat(Array.from(keys)[0] as string)}
                    variant="bordered"
                  >
                    <SelectItem key="pdf">PDF Document</SelectItem>
                    <SelectItem key="excel">Excel Spreadsheet</SelectItem>
                    <SelectItem key="csv">CSV File</SelectItem>
                  </Select>
                  <div className="text-sm text-default-500">
                    <p>• PDF: Complete report with charts and tables</p>
                    <p>• Excel: Data tables for further analysis</p>
                    <p>• CSV: Raw data for import into other systems</p>
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Cancel
                </Button>
                <Button color="primary" onPress={handleExport}>
                  Export
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
