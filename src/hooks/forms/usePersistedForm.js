import { useEffect, useState } from 'react';
import { submissionService } from '../../services';

export function usePersistedForm(storageKey, initialValues) {
  const [values, setValues] = useState(() => submissionService.getDraft(storageKey, initialValues));

  useEffect(() => {
    submissionService.setDraft(storageKey, values);
  }, [storageKey, values]);

  const reset = () => {
    setValues(initialValues);
    submissionService.clearDraft(storageKey);
  };

  return { values, setValues, reset };
}


