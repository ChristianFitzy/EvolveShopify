import { Page, Card, Text } from '@shopify/polaris';

export default function Import() {
  return (
    <Page
      title="Import Data"
      backAction={{ content: 'Dashboard', url: '/' }}
    >
      <Card>
        <Text as="p" variant="bodyMd">
          Data import interface coming soon...
        </Text>
      </Card>
    </Page>
  );
}
