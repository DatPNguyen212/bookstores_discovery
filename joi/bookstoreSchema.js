import Joi from 'joi'
import customMsgs from './customMsgs.js'

const VALID_GENRES = [
  'fantasy',
  'science',
  'fiction',
  'romance',
  'mystery',
  'thriller',
  'historical',
  'horror',
  'non-fiction',
]

const VALID_OPEN_DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

const bookstoreJoiSchema = Joi.object({
  bookstore: Joi.object({
    name: Joi.string().required().max(100).messages(customMsgs),
    address: Joi.string().max(255).required().messages(customMsgs),
    description: Joi.string().max(500).required().messages(customMsgs),
    genres: Joi.alternatives()
      .try(
        Joi.array()
          .items(
            Joi.string()
              .label('genre item')
              .valid(...VALID_GENRES)
              .messages(customMsgs)
          )
          .min(1)
          .messages(customMsgs),
        Joi.string()
          .label('genre item')
          .valid(...VALID_GENRES)
          .messages(customMsgs)
      )
      .required()
      .messages(customMsgs),
    images: Joi.string().required().messages(customMsgs),
    openDays: Joi.alternatives()
      .try(
        Joi.array()
          .items(
            Joi.string()
              .label('day item')
              .valid(...VALID_OPEN_DAYS)
              .messages(customMsgs)
          )
          .min(1)
          .messages(customMsgs),
        Joi.string()
          .label('day item')
          .valid(...VALID_OPEN_DAYS)
          .messages(customMsgs)
      )
      .required()
      .messages(customMsgs),
  }),
})

export default bookstoreJoiSchema
