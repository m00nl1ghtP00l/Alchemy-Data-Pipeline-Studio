import React from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { SaveIcon } from 'lucide-react';
export function Settings() {
  return <div className="flex-1 overflow-auto">
      <div className="max-w-4xl mx-auto p-8">
        <PageHeader title="Settings" description="Manage your Alchemy workspace configuration" />

        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-semibold text-slate-50 mb-4">
              Workspace
            </h3>
            <div className="space-y-4">
              <Input label="Workspace Name" defaultValue="Production Analytics" />
              <Input label="ClickHouse Endpoint" defaultValue="clickhouse://cluster.example.com:9000" />
              <Input label="Default Database" defaultValue="analytics" />
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold text-slate-50 mb-4">
              Notifications
            </h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-emerald-500" />
                <span className="text-slate-300">
                  Email alerts for pipeline failures
                </span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-emerald-500" />
                <span className="text-slate-300">
                  Slack notifications for critical events
                </span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 text-emerald-500" />
                <span className="text-slate-300">
                  Weekly performance reports
                </span>
              </label>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold text-slate-50 mb-4">
              API Access
            </h3>
            <div className="space-y-4">
              <Input label="API Key" type="password" defaultValue="alchemy_sk_1234567890abcdef" helperText="Keep this key secure and never share it publicly" />
              <Button variant="secondary" size="sm">
                Regenerate Key
              </Button>
            </div>
          </Card>

          <div className="flex justify-end">
            <Button variant="primary" size="md">
              <SaveIcon className="w-4 h-4" />
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>;
}