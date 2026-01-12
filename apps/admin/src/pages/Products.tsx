import { Page, Card, Text } from '@shopify/polaris';

export default function Products() {
  return (
    <Page
      title="Products"
      backAction={{ content: 'Dashboard', url: '/' }}
    >
      <Card>
        <Text as="p" variant="bodyMd">
          Product management interface coming soon...
        </Text>
      </Card>
    </Page>
  );
}
