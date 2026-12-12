import { expect, test } from '@playwright/test'

import { openPage } from '../support'

const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64',
)

const image = (name: string) => ({ name, mimeType: 'image/png', buffer: PNG })

test.describe('File Uploader', () => {
  test.beforeEach(async ({ page }) => {
    await openPage(page, 'file-uploader', { icons: 'blank' })
  })

  test('파일을 고르면 개수를 알리고 첨부 목록에 올린다', async ({ page }) => {
    const example = page.locator('fff-file-uploader').first()
    await expect(example).toContainText('선택된 파일이 없습니다.')

    await example.locator('input[type="file"]').setInputFiles([image('a.png'), image('b.png')])

    await expect(example).toContainText('2개 파일을 선택했습니다.')
    const attached = example.getByRole('list', { name: '첨부한 파일' })
    await expect(attached.getByRole('listitem')).toHaveCount(2)
    await expect(attached).toContainText('a.png')
    await expect(attached).toContainText('b.png')
  })

  test('첨부한 파일을 하나씩 지울 수 있다', async ({ page }) => {
    const example = page.locator('fff-file-uploader').first()
    await example.locator('input[type="file"]').setInputFiles([image('a.png'), image('b.png')])
    const attached = example.getByRole('list', { name: '첨부한 파일' })
    await expect(attached.getByRole('listitem')).toHaveCount(2)

    await attached.getByRole('button', { name: '삭제' }).first().click()

    await expect(example).toContainText('1개 파일을 선택했습니다.')
    await expect(attached.getByRole('listitem')).toHaveCount(1)
  })
})
