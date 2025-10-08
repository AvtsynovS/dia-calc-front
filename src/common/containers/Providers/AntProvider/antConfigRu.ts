import { ruRU } from '@common/ui-kit';

export const antConfigRu = {
  ...ruRU,
  DatePicker: {
    ...ruRU.DatePicker!,
    lang: {
      ...ruRU.DatePicker!.lang,
      fieldDateFormat: 'DD.MM.YYYY',
      fieldDateTimeFormat: 'DD.MM.YYYY HH:mm:ss',
      yearFormat: 'YYYY',
      cellYearFormat: 'YYYY',
    },
  },
};
