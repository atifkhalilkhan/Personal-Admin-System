import { useEffect, useState } from 'react';
import { getReports, createReport, getDashboardStats, getTodos, getTransactions } from '@/db/api';
import type { Report } from '@/types/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { FileText, Download, Calendar, TrendingUp, TrendingDown, CheckSquare } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const data = await getReports();
      setReports(data);
    } catch (error) {
      console.error('Failed to load reports:', error);
      toast({
        title: 'Error',
        description: 'Failed to load reports',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const generateReport = async (type: 'weekly' | 'monthly') => {
    setGenerating(true);
    try {
      const now = new Date();
      let periodStart: Date;
      let periodEnd: Date = now;

      if (type === 'weekly') {
        periodStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      } else {
        periodStart = new Date(now.getFullYear(), now.getMonth(), 1);
        periodEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      }

      // Fetch data for the report
      const [stats, todos, transactions] = await Promise.all([
        getDashboardStats(),
        getTodos({
          date_from: periodStart.toISOString().split('T')[0],
          date_to: periodEnd.toISOString().split('T')[0],
        }),
        getTransactions({
          date_from: periodStart.toISOString().split('T')[0],
          date_to: periodEnd.toISOString().split('T')[0],
        }),
      ]);

      // Calculate financial data with whole numbers
      const income = Math.round(
        transactions
          .filter((t) => t.type === 'income')
          .reduce((sum, t) => sum + Number(t.amount), 0)
      );
      const expenses = Math.round(
        transactions
          .filter((t) => t.type === 'expense')
          .reduce((sum, t) => sum + Number(t.amount), 0)
      );

      // Generate report summary
      const reportSummary = {
        period: `${periodStart.toLocaleDateString()} - ${periodEnd.toLocaleDateString()}`,
        todos: {
          total: todos.length,
          completed: todos.filter((t) => t.status === 'completed').length,
          pending: todos.filter((t) => t.status === 'pending').length,
          missed: todos.filter((t) => t.status === 'missed').length,
        },
        finance: {
          income,
          expenses,
          net: income - expenses,
        },
        stats: {
          companies: stats.totalCompanies,
          clients: stats.totalClients,
          files: stats.totalFiles,
          skills: stats.totalSkills,
        },
      };

      // Save report to database
      await createReport({
        title: `${type.charAt(0).toUpperCase() + type.slice(1)} Report - ${now.toLocaleDateString()}`,
        type,
        period_start: periodStart.toISOString().split('T')[0],
        period_end: periodEnd.toISOString().split('T')[0],
        data: reportSummary,
      });

      toast({
        title: 'Report Generated',
        description: `${type.charAt(0).toUpperCase() + type.slice(1)} report has been generated successfully`,
      });

      loadReports();
    } catch (error) {
      console.error('Failed to generate report:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate report',
        variant: 'destructive',
      });
    } finally {
      setGenerating(false);
    }
  };

  const viewReport = (report: Report) => {
    if (!report.data) {
      toast({
        title: 'Error',
        description: 'Report data not available',
        variant: 'destructive',
      });
      return;
    }

    // Display report details in a formatted way
    const data = report.data as {
      period: string;
      todos: { total: number; completed: number; pending: number; missed: number };
      finance: { income: number; expenses: number; net: number };
      stats: { companies: number; clients: number; files: number; skills: number };
    };

    const message = `
Period: ${data.period}

Todos:
- Total: ${data.todos.total}
- Completed: ${data.todos.completed}
- Pending: ${data.todos.pending}
- Missed: ${data.todos.missed}

Finance:
- Income: $${data.finance.income}
- Expenses: $${data.finance.expenses}
- Net: $${data.finance.net}

Overview:
- Companies: ${data.stats.companies}
- Clients: ${data.stats.clients}
- Files: ${data.stats.files}
- Skills: ${data.stats.skills}
    `.trim();

    alert(message);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48 bg-muted" />
        <Skeleton className="h-96 bg-muted" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">Generate and view system reports</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Weekly Report
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Generate a comprehensive report for the last 7 days including todos (completed,
              pending, missed), income, expenses, and activity summary.
            </p>
            <Button
              onClick={() => generateReport('weekly')}
              disabled={generating}
              className="w-full"
            >
              <FileText className="w-4 h-4 mr-2" />
              {generating ? 'Generating...' : 'Generate Weekly Report'}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Monthly Report
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Generate a comprehensive report for the current month including todos, income,
              expenses, files uploaded, and client/company activities.
            </p>
            <Button
              onClick={() => generateReport('monthly')}
              disabled={generating}
              className="w-full"
            >
              <FileText className="w-4 h-4 mr-2" />
              {generating ? 'Generating...' : 'Generate Monthly Report'}
            </Button>
          </CardContent>
        </Card>
      </div>

      {reports.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="w-12 h-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium mb-2">No reports generated yet</p>
            <p className="text-sm text-muted-foreground text-center max-w-md">
              Generate your first report using the buttons above to get insights into your todos,
              finances, and overall activity.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Generated Reports ({reports.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Period</TableHead>
                    <TableHead>Summary</TableHead>
                    <TableHead>Generated</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reports.map((report) => {
                    const data = report.data as {
                      todos: { completed: number; pending: number; missed: number };
                      finance: { income: number; expenses: number };
                    } | null;

                    return (
                      <TableRow key={report.id}>
                        <TableCell className="font-medium">{report.title}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize">
                            {report.type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm">
                            <Calendar className="w-4 h-4" />
                            {new Date(report.period_start).toLocaleDateString()} -{' '}
                            {new Date(report.period_end).toLocaleDateString()}
                          </div>
                        </TableCell>
                        <TableCell>
                          {data && (
                            <div className="flex flex-col gap-1 text-xs">
                              <div className="flex items-center gap-1">
                                <CheckSquare className="w-3 h-3" />
                                <span>
                                  {data.todos.completed}✓ {data.todos.pending}⏳{' '}
                                  {data.todos.missed}✗
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="flex items-center gap-1 text-accent">
                                  <TrendingUp className="w-3 h-3" />${data.finance.income}
                                </span>
                                <span className="flex items-center gap-1 text-destructive">
                                  <TrendingDown className="w-3 h-3" />${data.finance.expenses}
                                </span>
                              </div>
                            </div>
                          )}
                        </TableCell>
                        <TableCell>
                          {new Date(report.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => viewReport(report)}
                          >
                            <Download className="w-4 h-4 mr-2" />
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
