import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import * as fs from 'fs'
import * as path from 'path'

import * as sinon from 'sinon'

import {
  createGetManagementToken,
  getManagementToken,
  GetManagementTokenOptions,
} from './get-management-token'
import { HttpClient, HttpError, Response } from '../utils'
import { Logger } from '../utils'
import { sign } from 'jsonwebtoken'
import { LRUCache } from 'lru-cache'

const PRIVATE_KEY = fs.readFileSync(path.join(__dirname, '..', '..', 'keys', 'key.pem'), 'utf-8')
const APP_ID = 'app_id'
const SPACE_ID = 'space_id'
const ENVIRONMENT_ID = 'env_id'
const DEFAULT_OPTIONS: GetManagementTokenOptions = {
  appInstallationId: APP_ID,
  spaceId: SPACE_ID,
  environmentId: ENVIRONMENT_ID,
  reuseToken: false,
}
const noop = () => {}

const defaultCache: LRUCache<string, string> = new LRUCache({ max: 10 })

describe('getManagementToken', () => {
  let fetchStub: sinon.SinonStub

  beforeEach(() => {
    fetchStub = sinon.stub(global, 'fetch')
  })

  afterEach(() => {
    fetchStub.restore()
  })

  it('fetches a token', async () => {
    const mockToken = 'token'
    const logger = noop as unknown as Logger
    const post = sinon.stub()
    post.resolves({ statusCode: 201, body: JSON.stringify({ token: mockToken }) })
    const httpClient = { post } as unknown as HttpClient
    const getManagementToken = createGetManagementToken(logger, httpClient, defaultCache)

    const result = await getManagementToken(PRIVATE_KEY, DEFAULT_OPTIONS)

    expect(result).toEqual(mockToken)
    expect(
      post.calledWith(
        `spaces/${SPACE_ID}/environments/${ENVIRONMENT_ID}/app_installations/${APP_ID}/access_tokens`,
        sinon.match({ headers: { Authorization: sinon.match.string } }),
      ),
    ).toBe(true)
  })

  it('caches token while valid', async () => {
    const logger = noop as unknown as Logger
    const post = sinon.stub()
    const mockToken = sign({ a: 'b' }, 'a-secret-key', {
      expiresIn: '10 minutes',
    })

    post.resolves({ statusCode: 201, body: JSON.stringify({ token: mockToken }) })
    const httpClient = { post } as unknown as HttpClient
    const getManagementToken = createGetManagementToken(logger, httpClient, defaultCache)

    const optionsWithCaching = { ...DEFAULT_OPTIONS, reuseToken: true }
    const result = await getManagementToken(PRIVATE_KEY, optionsWithCaching)
    expect(result).toBe(mockToken)
    const secondResult = await getManagementToken(PRIVATE_KEY, optionsWithCaching)
    expect(secondResult).toBe(mockToken)

    expect(post.calledOnce).toBe(true)
  })

  it('does not cache expired token', async () => {
    const logger = noop as unknown as Logger
    const post = sinon.stub()
    const mockToken = sign({ a: 'b' }, 'a-secret-key', {
      expiresIn: '5 minutes',
    })

    post.resolves({ statusCode: 201, body: JSON.stringify({ token: mockToken }) })
    const httpClient = { post } as unknown as HttpClient
    const cache: LRUCache<string, string> = new LRUCache({ max: 10 })
    const getManagementToken = createGetManagementToken(logger, httpClient, cache)

    const optionsWithCaching = { ...DEFAULT_OPTIONS, reuseToken: true }
    const result = await getManagementToken(PRIVATE_KEY, optionsWithCaching)
    expect(result).toBe(mockToken)

    // Overwrite TTL expiry to 5ms
    const cacheKey = APP_ID + SPACE_ID + ENVIRONMENT_ID + PRIVATE_KEY.slice(32, 132)
    cache.set(cacheKey, result, { ttl: 0.005 })

    // Sleep 10ms
    await new Promise((resolve) => {
      setTimeout(resolve, 10)
    })

    const secondResult = await getManagementToken(PRIVATE_KEY, optionsWithCaching)
    expect(secondResult).toBe(mockToken)
    expect(post.calledTwice).toBe(true)
  })

  describe('cache lifetime', () => {
    const optionsWithCaching = { ...DEFAULT_OPTIONS, reuseToken: true }

    const setup = (expiresIn: string) => {
      const post = sinon.stub()
      post.resolves({
        statusCode: 201,
        body: JSON.stringify({ token: sign({ a: 'b' }, 'a-secret-key', { expiresIn }) }),
      })
      const getManagementToken = createGetManagementToken(
        noop as unknown as Logger,
        { post } as unknown as HttpClient,
        new LRUCache({ max: 10 }),
      )
      return { post, getManagementToken }
    }

    beforeEach(() => {
      // lru-cache holds the real performance object, which fake timers swap out rather than patch
      vi.spyOn(performance, 'now').mockImplementation(() => Date.now())
      vi.useFakeTimers()
    })

    afterEach(() => {
      vi.restoreAllMocks()
      vi.useRealTimers()
    })

    it('reuses the token for most of its lifetime', async () => {
      const { post, getManagementToken } = setup('10 minutes')

      await getManagementToken(PRIVATE_KEY, optionsWithCaching)
      vi.advanceTimersByTime(5 * 60 * 1000)
      await getManagementToken(PRIVATE_KEY, optionsWithCaching)
      vi.advanceTimersByTime((10 * 60 - 5 * 60 - 11) * 1000)
      await getManagementToken(PRIVATE_KEY, optionsWithCaching)

      expect(post.callCount).toBe(1)
    })

    it('mints a new token once inside the safety margin before expiry', async () => {
      const { post, getManagementToken } = setup('10 minutes')

      await getManagementToken(PRIVATE_KEY, optionsWithCaching)
      vi.advanceTimersByTime((10 * 60 - 9) * 1000)
      await getManagementToken(PRIVATE_KEY, optionsWithCaching)

      expect(post.callCount).toBe(2)
    })

    it('does not cache a token that expires within the safety margin', async () => {
      const { post, getManagementToken } = setup('10 seconds')

      await getManagementToken(PRIVATE_KEY, optionsWithCaching)
      vi.advanceTimersByTime(60 * 60 * 1000)
      await getManagementToken(PRIVATE_KEY, optionsWithCaching)

      expect(post.callCount).toBe(2)
    })
  })

  describe('when using a keyId', () => {
    it('fetches a token', async () => {
      const mockToken = 'token'
      const logger = noop as unknown as Logger
      const post = sinon.stub()
      post.resolves({ statusCode: 201, body: JSON.stringify({ token: mockToken }) })
      const httpClient = { post } as unknown as HttpClient
      const getManagementToken = createGetManagementToken(logger, httpClient, defaultCache)

      const result = await getManagementToken(PRIVATE_KEY, { ...DEFAULT_OPTIONS, keyId: 'keyId' })

      expect(result).toEqual(mockToken)
      expect(
        post.calledWith(
          `spaces/${SPACE_ID}/environments/${ENVIRONMENT_ID}/app_installations/${APP_ID}/access_tokens`,
          sinon.match({ headers: { Authorization: sinon.match.string } }),
        ),
      ).toBe(true)
    })
  })

  describe('when private key is incorrect', () => {
    it('throws if missing', async () => {
      await expect(async () => {
        // @ts-ignore Testing javascript code
        await getManagementToken(undefined, DEFAULT_OPTIONS)
      }).rejects.toThrow()
    })
    it('throws if generated with wrong algorithm', async () => {
      await expect(async () => {
        await getManagementToken('not_a_private_key', DEFAULT_OPTIONS)
      }).rejects.toThrow()
    })
  })

  describe('when having API problems', () => {
    it(`throws when API returns an error`, async () => {
      const logger = noop as unknown as Logger
      const post = sinon.stub().rejects(new HttpError({ statusCode: 500 } as unknown as Response))
      const httpClient = { post } as unknown as HttpClient
      const getManagementToken = createGetManagementToken(logger, httpClient, defaultCache)

      await expect(async () => {
        await getManagementToken(PRIVATE_KEY, DEFAULT_OPTIONS)
      }).rejects.toThrow(HttpError)
    })
  })
})
