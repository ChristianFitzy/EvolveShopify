import { Page, Card, Text } from '@shopify/polaris';

export default function Vehicles() {
  return (
    <Page
      title="Vehicles"
      backAction={{ content: 'Dashboard', url: '/' }}
    >
      <Card>
        <Text as="p" variant="bodyMd">
          Vehicle database interface coming soon...
        </Text>
      </Card>
    </Page>
  );
}
