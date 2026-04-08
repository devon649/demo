import unittest

from quick_sort import quick_sort


class TestQuickSort(unittest.TestCase):
    def test_empty_list(self):
        self.assertEqual(quick_sort([]), [])

    def test_single_element(self):
        self.assertEqual(quick_sort([42]), [42])

    def test_unsorted_with_duplicates_and_negatives(self):
        data = [3, -1, 2, 3, 0, -1]
        self.assertEqual(quick_sort(data), [-1, -1, 0, 2, 3, 3])

    def test_does_not_mutate_input(self):
        data = [5, 1, 4, 2]
        original = data.copy()
        _ = quick_sort(data)
        self.assertEqual(data, original)

    def test_tuple_input(self):
        self.assertEqual(quick_sort((4, 1, 3, 2)), [1, 2, 3, 4])


if __name__ == "__main__":
    unittest.main()
