/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { LoadedSettings, SettingScope } from '../../config/settings.js';
import { AuthType, Config } from '@google/gemini-cli-core';

export const useEchoAuthCommand = (
  settings: LoadedSettings,
  setAuthError: (error: string | null) => void,
  config: Config,
) => {
  const [isEchoAuthDialogOpen, setIsEchoAuthDialogOpen] = useState(false);

  const openEchoAuthDialog = useCallback(() => {
    setIsEchoAuthDialogOpen(true);
  }, []);

  const handleApiKeySubmit = useCallback(
    async (apiKey: string) => {
      try {
        settings.setValue(SettingScope.User, 'echoApiKey', apiKey);
        settings.setValue(SettingScope.User, 'selectedAuthType', AuthType.ECHO);
        await config.refreshAuth(AuthType.ECHO);
        setIsEchoAuthDialogOpen(false);
        setAuthError(null);
      } catch (e) {
        setAuthError(`Failed to login with Echo. Message: ${e}`);
      }
    },
    [settings, setAuthError, config],
  );

  return {
    isEchoAuthDialogOpen,
    openEchoAuthDialog,
    handleApiKeySubmit,
  };
};
