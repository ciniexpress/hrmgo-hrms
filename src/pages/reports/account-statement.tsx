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
  Avatar,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Tabs,
  Tab,
  Divider
} from "@heroui/react";
import { Icon } from "@iconify/react";
import {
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
  Cell
} from "recharts";

// Sample account statement data
const accountData = [
  { month: "Jan", income: 45000, expense: 32000, balance: 13000 },
  { month: "Feb", income: 52000, expense: 38000, balance: 27000 },
  { month: "Mar", income: 48000, expense: 35000, balance: 40000 },
  { month: "Apr", income: 55000, expense: 40000, balance: 55000 },
  { month: "May", income: 60000, expense: 42000, balance: 73000 },
  { month: "Jun", income: 58000, expense: 41000, balance: 90000 },
  { month: "Jul", income: 62000, expense: 43000, balance: 109000 },
  { month: "Aug", income: 65000, expense: 45000, balance: 129000 },
  { month: "Sep", income: 68000, expense: 47000, balance: 150000 },
  { month: "Oct", income: 70000, expense: 48000, balance: 172000 },
  { month: "Nov", income: 72000, expense: 50000, balance: 194000 },
  { month: "Dec", income: 75000, expense: 52000, balance: 217000 },
];

const transactionData = [
  {
    id: 1,
    date: "2024-01-15",
    description: "Salary Payment - January",
    type: "credit",
    amount: 45000,
    balance: 13000,
    category: "Salary",
    reference: "SAL-2024-001"
  },
  {
    id: 2,
    date: "2024-01-16",
    description: "Office Rent Payment",
    type: "debit",
    amount: 10000,
    balance: 3000,
    category: "Rent",
    reference: "RENT-2024-001"
  },
  {
    id: 3,
    date: "2024-01-17",
    description: "Utility Bills Payment",
    type: "debit",
    amount: 2500,
    balance: 500,
    category: "Utilities",
    reference: "UTIL-2024-001"
  },
  {
    id: 4,
    date: "2024-01-18",
    description: "Employee Benefits",
    type: "debit",
    amount: 8000,
    balance: -7500,
    category: "Benefits",
    reference: "BEN-2024-001"
  },
  {
    id: 5,
    date: "2024-01-20",
    description: "Client Payment - Project Alpha",
    type: "credit",
    amount: 25000,
    balance: 17500,
    category: "Revenue",
    reference: "REV-2024-001"
  },
  {
    id: 6,
    date: "2024-01-22",
    description: "Marketing Campaign",
    type: "debit",
    amount: 5000,
    balance: 12500,
    category: "Marketing",
    reference: "MKT-2024-001"
  },
  {
    id: 7,
    date: "2024-01-25",
    description: "Equipment Purchase",
    type: "debit",
    amount: 12000,
    balance: 500,
    category: "Equipment",
    reference: "EQ-2024-001"
  },
  {
    id: 8,
    date: "2024-01-28",
    description: "Interest Earned",
    type: "credit",
    amount: 150,
    balance: 650,
    category: "Interest",
    reference: "INT-2024-001"
  },
];

const categoryData = [
  { name: "Salary", amount: 45000, type: "income", color: "#0070F3" },
  { name: "Revenue", amount: 25000, type: "income", color: "#17C964" },
  { name: "Interest", amount: 150, type: "income", color: "#8B5CF6" },
  { name: "Rent", amount: 10000, type: "expense", color: "#F31260" },
  { name: "Utilities", amount: 2500, type: "expense", color: "#F5A524" },
  { name: "Benefits", amount: 8000, type: "expense", color: "#FF6B6B" },
  { name: "Marketing", amount: 5000, type: "expense", color: "#8884D8" },
  { name: "Equipment", amount: 12000, type: "expense", color: "#10B981" },
];

export default function AccountStatementReport() {
  const [selectedPeriod, setSelectedPeriod] = useState("2024");
  const [selectedAccount, setSelectedAccount] = useState("main");
  const [selectedType, setSelectedType] = useState("all");
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState("pdf");

  // Calculate totals
  const totalIncome = accountData.reduce((sum, item) => sum + item.income, 0);
  const totalExpense = accountData.reduce((sum, item) => sum + item.expense, 0);
  const currentBalance = accountData[accountData.length - 1].balance;
  const netProfit = totalIncome - totalExpense;

  // Handle export
  const handleExport = () => {
    const data = {
      period: selectedPeriod,
      account: selectedAccount,
      type: selectedType,
      totalIncome,
      totalExpense,
      currentBalance,
      netProfit,
      monthlyData: accountData,
      transactionData,
      categoryData
    };

    if (exportFormat === "pdf") {
      console.log("Exporting PDF:", data);
    } else if (exportFormat === "excel") {
      console.log("Exporting Excel:", data);
    }
    
    setIsExportModalOpen(false);
  };

  const getTransactionTypeColor = (type: string) => {
    return type === "credit" ? "success" : "danger";
  };

  const getTransactionTypeIcon = (type: string) => {
    return type === "credit" ? "lucide:arrow-up" : "lucide:arrow-down";
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Account Statement</h1>
          <p className="text-default-500 mt-2">Financial transactions and account balance tracking</p>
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
          <Select
            placeholder="Account"
            selectedKeys={[selectedAccount]}
            onSelectionChange={(keys) => setSelectedAccount(Array.from(keys)[0] as string)}
            className="w-40"
            variant="bordered"
          >
            <SelectItem key="main">Main Account</SelectItem>
            <SelectItem key="savings">Savings Account</SelectItem>
            <SelectItem key="business">Business Account</SelectItem>
          </Select>
          <Button
            color="primary"
            startContent={<Icon icon="lucide:download" />}
            onPress={() => setIsExportModalOpen(true)}
          >
            Export Statement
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
              <p className="text-success text-sm mt-1">+15.2% from last year</p>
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
              <p className="text-danger text-sm mt-1">+8.7% from last year</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-primary">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-primary/10">
              <Icon icon="lucide:dollar-sign" className="text-2xl text-primary" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Current Balance</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                ${currentBalance.toLocaleString()}
              </h3>
              <p className="text-primary text-sm mt-1">+22.1% from last year</p>
            </div>
          </CardBody>
        </Card>

        <Card className="border-l-4 border-l-warning">
          <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className="p-3 rounded-full bg-warning/10">
              <Icon icon="lucide:percent" className="text-2xl text-warning" />
            </div>
            <div>
              <p className="text-default-500 font-medium">Net Profit</p>
              <h3 className="text-2xl font-bold text-foreground mt-1">
                ${netProfit.toLocaleString()}
              </h3>
              <p className="text-warning text-sm mt-1">+18.5% from last year</p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Account Balance Trend */}
        <Card>
          <CardHeader className="pb-2 pt-6 px-6">
            <div>
              <h4 className="font-bold text-large text-foreground">Account Balance Trend</h4>
              <p className="text-xs text-default-500 mt-1">Monthly balance progression</p>
            </div>
          </CardHeader>
          <CardBody className="py-4 px-6">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={accountData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name) => [`$${value.toLocaleString()}`, 
                      name === 'balance' ? 'Balance' : 
                      name === 'income' ? 'Income' : 'Expense'
                    ]}
                    labelFormatter={(label) => `Month: ${label}`}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="balance" 
                    stroke="#0070F3" 
                    strokeWidth={3}
                    dot={{ fill: '#0070F3', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>

        {/* Income vs Expense Categories */}
        <Card>
          <CardHeader className="pb-2 pt-6 px-6">
            <div>
              <h4 className="font-bold text-large text-foreground">Income vs Expense Categories</h4>
              <p className="text-xs text-default-500 mt-1">Breakdown by category</p>
            </div>
          </CardHeader>
          <CardBody className="py-4 px-6">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={100} />
                  <Tooltip 
                    formatter={(value) => [`$${value.toLocaleString()}`, 'Amount']}
                  />
                  <Bar 
                    dataKey="amount" 
                    fill={(entry) => entry.type === 'income' ? '#17C964' : '#F31260'}
                    name="Amount"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Transaction History Table */}
      <Card>
        <CardHeader className="pb-2 pt-6 px-6">
          <div>
            <h4 className="font-bold text-large text-foreground">Transaction History</h4>
            <p className="text-xs text-default-500 mt-1">Recent financial transactions</p>
          </div>
        </CardHeader>
        <CardBody className="px-6 py-4">
          <Table aria-label="Transaction history table">
            <TableHeader>
              <TableColumn>DATE</TableColumn>
              <TableColumn>DESCRIPTION</TableColumn>
              <TableColumn>CATEGORY</TableColumn>
              <TableColumn>REFERENCE</TableColumn>
              <TableColumn>AMOUNT</TableColumn>
              <TableColumn>BALANCE</TableColumn>
              <TableColumn>TYPE</TableColumn>
            </TableHeader>
            <TableBody>
              {transactionData.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell>
                    <span className="text-sm font-medium">{transaction.date}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">{transaction.description}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Chip size="sm" variant="flat" color="default">
                      {transaction.category}
                    </Chip>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-default-500 font-mono">
                      {transaction.reference}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Icon 
                        icon={getTransactionTypeIcon(transaction.type)} 
                        className={`text-lg ${
                          transaction.type === 'credit' ? 'text-success' : 'text-danger'
                        }`} 
                      />
                      <span className={`font-semibold ${
                        transaction.type === 'credit' ? 'text-success' : 'text-danger'
                      }`}>
                        {transaction.type === 'credit' ? '+' : '-'}${transaction.amount.toLocaleString()}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-semibold">
                      ${transaction.balance.toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Chip
                      size="sm"
                      color={getTransactionTypeColor(transaction.type)}
                      variant="flat"
                    >
                      {transaction.type === 'credit' ? 'Credit' : 'Debit'}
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
                <h3 className="text-lg font-semibold">Export Account Statement</h3>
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
                    <p>• PDF: Complete statement with charts and transactions</p>
                    <p>• Excel: Transaction data for further analysis</p>
                    <p>• CSV: Raw transaction data for import</p>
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
