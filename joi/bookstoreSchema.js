import Joi from 'joi'
import customMsgs from './customMsgs.js'

const validGenres = [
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
const validGenresInMsg = validGenres.join(', ')

const validOpenDays = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]
const validOpenDaysInMsg = validOpenDays.join(', ')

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
              .valid(...validGenres)
              .messages(customMsgs)
          )
          .min(1)
          .required()
          .messages(customMsgs),
        Joi.string()
          .label('genre item')
          .valid(...validGenres)
          .required()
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
              .valid(...validOpenDays)
              .messages(customMsgs)
          )
          .min(1)
          .required()
          .messages(customMsgs),
        Joi.string()
          .label('day item')
          .valid(...validOpenDays)
          .required()
          .messages(customMsgs)
      )
      .required()
      .messages(customMsgs),
  }),
})

export default bookstoreJoiSchema
export { validGenres, validOpenDays, validGenresInMsg, validOpenDaysInMsg }
