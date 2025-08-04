/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { Box, Text } from 'ink';
import TextInput from 'ink-text-input';
import { useState } from 'react';

interface EchoAuthDialogProps {
  onApiKeySubmit: (apiKey: string) => void;
}

export const EchoAuthDialog = ({ onApiKeySubmit }: EchoAuthDialogProps) => {
  const [apiKey, setApiKey] = useState('');

  const handleSubmit = () => {
    onApiKeySubmit(apiKey);
  };

  return (
    <Box flexDirection="column">
      <Text>
        Please open the following URL in your browser to authenticate with Echo:
      </Text>
      <Text>
        https://echo.merit.systems/cli-auth?appId=2b17dbfa-655f-4dd4-b9e1-cff97d38b435
      </Text>
      <Box marginTop={1}>
        <Text>Paste your API key here: </Text>
        <TextInput
          value={apiKey}
          onChange={setApiKey}
          onSubmit={handleSubmit}
        />
      </Box>
    </Box>
  );
};
